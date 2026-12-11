<?php

namespace Tests\Feature;

use App\Models\Portfolio;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Notification;
use Laravel\Fortify\Features;
use Tests\TestCase;

class MultiUserPortfolioTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();
        config(['fortify.features' => [Features::registration(), Features::emailVerification(), Features::resetPasswords()]]);
        Notification::fake();
    }

    public function test_registration_creates_a_non_admin_customer_and_pending_resume(): void
    {
        $this->post('/register', [
            'name' => 'New Member',
            'email' => 'member@example.test',
            'password' => 'password',
            'password_confirmation' => 'password',
            'role' => 'platform_admin',
            'status' => 'approved',
        ])->assertRedirect('/dashboard');

        $user = User::query()->where('email', 'member@example.test')->firstOrFail();
        $this->assertSame('portfolio_owner', $user->role);
        $this->assertSame('pending', $user->status);
        $this->assertSame('pending', $user->portfolio->status);
        $this->assertNotEmpty($user->portfolio->slug);
    }

    public function test_public_resume_requires_approved_account_and_resume_and_aliases_share_content(): void
    {
        $owner = User::factory()->create(['status' => 'approved']);
        $portfolio = $owner->portfolio()->create([
            'name' => 'Public member', 'slug' => 'public-member', 'status' => 'approved', 'theme' => 'classic',
        ]);
        $portfolio->entries()->create(['kind' => 'project', 'title' => 'Shared work']);
        $portfolio->aliases()->create(['slug' => 'my-work']);

        $this->get('/u/public-member')->assertInertia(fn ($page) => $page
            ->where('portfolio.name', 'Public member')
            ->where('portfolio.theme', 'classic')
            ->where('entries.0.title', 'Shared work'));
        $this->get('/u/my-work')->assertInertia(fn ($page) => $page->where('portfolio.id', $portfolio->id));

        $owner->forceFill(['email_verified_at' => null])->save();
        $this->get('/u/public-member')->assertOk();
        $owner->forceFill(['status' => 'pending'])->save();
        $this->get('/u/public-member')->assertNotFound();
        $owner->update(['status' => 'approved']);
        $portfolio->update(['status' => 'blocked']);
        $this->get('/u/my-work')->assertNotFound();
    }

    public function test_configured_platform_admin_can_moderate_user_and_resume_separately_with_audit(): void
    {
        $admin = User::factory()->create(['role' => 'platform_admin', 'status' => 'approved', 'email_verified_at' => now()]);
        config(['cms.admin_email' => 'some-other-address@example.test']);
        $owner = User::factory()->create(['status' => 'pending']);
        $owner->portfolio()->create(['name' => 'Review me', 'slug' => 'review-me', 'status' => 'pending']);

        $this->actingAs($admin)->put("/dashboard/admin/users/{$owner->id}/status", [
            'status' => 'approved', 'reason' => 'Identity review complete',
        ])->assertRedirect();
        $this->assertSame('pending', $owner->fresh()->portfolio->status);

        $this->put("/dashboard/admin/portfolios/{$owner->portfolio->id}/status", [
            'status' => 'approved', 'reason' => 'Resume review complete',
        ])->assertRedirect();
        $this->assertDatabaseHas('moderation_events', [
            'actor_id' => $admin->id, 'subject_type' => Portfolio::class,
            'subject_id' => $owner->portfolio->id, 'new_status' => 'approved',
        ]);
        $this->get('/u/review-me')->assertOk();
    }

    public function test_owner_can_reserve_multiple_unique_addresses_for_their_resume(): void
    {
        $owner = User::factory()->create(['email_verified_at' => now()]);
        $portfolio = $owner->portfolio()->create(['name' => 'Member', 'slug' => 'member']);

        $this->actingAs($owner)->post('/dashboard/aliases', ['slug' => 'member-work'])->assertRedirect();
        $this->assertDatabaseHas('portfolio_aliases', ['portfolio_id' => $portfolio->id, 'slug' => 'member-work']);
        $this->get('/dashboard')->assertInertia(fn ($page) => $page->where('portfolio.aliases.0.slug', 'member-work'));

        $other = User::factory()->create(['email_verified_at' => now()]);
        $other->portfolio()->create(['name' => 'Other', 'slug' => 'other']);
        $this->actingAs($other)->post('/dashboard/aliases', ['slug' => 'member-work'])->assertSessionHasErrors('slug');
        $this->assertDatabaseMissing('portfolio_aliases', ['slug' => 'member-work', 'portfolio_id' => $other->portfolio->id]);
    }

    public function test_public_contact_message_is_saved_to_the_correct_resume_owner_inbox(): void
    {
        $owner = User::factory()->create(['status' => 'approved']);
        $portfolio = $owner->portfolio()->create(['name' => 'Owner profile', 'slug' => 'owner-profile', 'status' => 'approved']);
        $portfolio->aliases()->create(['slug' => 'owner-link']);

        $this->post('/u/owner-link/messages', [
            'sender_name' => 'Visitor',
            'sender_email' => 'visitor@example.test',
            'body' => 'I would like to discuss a project with you.',
            'website' => '',
        ])->assertRedirect();

        $messageId = $portfolio->messages()->value('id');
        $this->assertNotNull($messageId);
        $this->assertDatabaseHas('portfolio_messages', [
            'id' => $messageId,
            'portfolio_id' => $portfolio->id,
            'sender_email' => 'visitor@example.test',
        ]);

        $this->actingAs($owner)->get('/dashboard')->assertInertia(fn ($page) => $page->where('portfolio.messages.0.sender_name', 'Visitor'));
        $other = User::factory()->create();
        $other->portfolio()->create(['name' => 'Other profile', 'slug' => 'other-profile']);
        $this->actingAs($other)->get('/dashboard')->assertInertia(fn ($page) => $page->where('portfolio.messages', []));
    }

    public function test_only_platform_admin_can_open_moderation_and_blocking_requires_reason(): void
    {
        $owner = User::factory()->create(['status' => 'approved', 'email_verified_at' => now()]);
        $owner->portfolio()->create(['name' => 'Owner', 'slug' => 'owner-profile']);
        $this->actingAs($owner)->get('/dashboard/admin')->assertForbidden();

        $admin = User::factory()->create(['role' => 'platform_admin', 'status' => 'approved', 'email_verified_at' => now()]);
        $this->actingAs($admin)->put("/dashboard/admin/users/{$owner->id}/status", [
            'status' => 'blocked', 'reason' => '',
        ])->assertSessionHasErrors('reason');
        $this->assertSame('approved', $owner->fresh()->status);

        $this->put("/dashboard/admin/users/{$owner->id}/status", [
            'status' => 'blocked', 'reason' => 'Repeated abuse reports',
        ])->assertRedirect();
        $this->actingAs($owner->fresh())->get('/dashboard')->assertForbidden();
        $this->assertDatabaseHas('moderation_events', ['subject_id' => $owner->id, 'new_status' => 'blocked']);
    }

    public function test_only_platform_admin_can_grant_a_platform_role_and_audit_the_reason(): void
    {
        $owner = User::factory()->create();
        $admin = User::factory()->create(['role' => 'platform_admin', 'status' => 'approved']);

        $this->actingAs($owner)->put("/dashboard/admin/users/{$owner->id}/role", [
            'role' => 'platform_admin', 'reason' => 'Testing forbidden promotion',
        ])->assertForbidden();

        $this->actingAs($admin)->put("/dashboard/admin/users/{$owner->id}/role", [
            'role' => 'platform_admin', 'reason' => 'Approved platform operator',
        ])->assertRedirect();
        $this->assertSame('platform_admin', $owner->fresh()->role);
        $this->assertDatabaseHas('moderation_events', [
            'actor_id' => $admin->id, 'subject_type' => User::class,
            'subject_id' => $owner->id, 'old_status' => 'portfolio_owner',
            'new_status' => 'platform_admin', 'reason' => 'Approved platform operator',
        ]);
    }
}
