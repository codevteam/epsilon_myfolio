<?php

namespace Tests\Feature;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class PortfolioCmsTest extends TestCase
{
    use RefreshDatabase;

    private function admin(): User
    {
        $user = User::factory()->create(['email_verified_at' => now(), 'role' => 'platform_admin', 'status' => 'approved']);
        config(['cms.admin_email' => $user->email]);

        return $user;
    }

    public function test_admin_can_save_profile_theme_and_publish_it_to_the_public_page(): void
    {
        $user = $this->admin();
        $user->portfolio()->create(['name' => 'Initial profile', 'slug' => 'initial-profile', 'status' => 'approved']);
        $this->actingAs($user);

        $this->put('/dashboard/portfolio', [
            'name' => 'Hossain Sanadgol', 'slug' => 'hossain-sanadgol', 'title' => 'Vue Developer', 'bio' => 'Vue and Nuxt open-source work.',
            'contact_email' => 'hello@example.com', 'avatar_url' => 'https://example.com/avatar.png',
            'github_url' => 'https://github.com/h-sanadgol', 'website_url' => 'https://example.com', 'theme' => 'myfolio',
        ])->assertSessionHasNoErrors();

        $this->assertDatabaseHas('portfolios', ['user_id' => $user->id, 'name' => 'Hossain Sanadgol', 'theme' => 'myfolio']);
        $this->get('/')->assertInertia(fn ($page) => $page->component('Welcome')->where('portfolio.name', 'Hossain Sanadgol')->where('portfolio.theme', 'myfolio'));
    }

    public function test_admin_can_create_entries_and_skills_that_appear_on_the_public_page(): void
    {
        $user = $this->admin();
        $portfolio = $user->portfolio()->create(['name' => 'Portfolio owner', 'status' => 'approved']);
        $this->actingAs($user);

        $this->post('/dashboard/entries', [
            'kind' => 'opensource', 'title' => 'Calendar picker', 'summary' => 'A datepicker component.',
            'year' => 2026, 'repository_url' => 'https://github.com/example/calendar', 'technologies' => 'Vue 3, Nuxt 3',
        ])->assertSessionHasNoErrors();
        $this->post('/dashboard/skills', ['name' => 'Vue 3', 'group_name' => 'Frameworks'])->assertSessionHasNoErrors();

        $this->assertDatabaseHas('portfolio_entries', ['portfolio_id' => $portfolio->id, 'title' => 'Calendar picker']);
        $this->assertDatabaseHas('portfolio_skills', ['portfolio_id' => $portfolio->id, 'name' => 'Vue 3']);
        $this->get('/')->assertInertia(fn ($page) => $page->where('entries.0.title', 'Calendar picker')->where('skills.0.name', 'Vue 3'));
    }

    public function test_entry_mutations_are_scoped_to_the_owner(): void
    {
        $admin = $this->admin();
        $other = User::factory()->create();
        $otherPortfolio = $other->portfolio()->create(['name' => 'Other profile']);
        $entry = $otherPortfolio->entries()->create(['title' => 'Private entry', 'kind' => 'project']);
        $this->actingAs($admin)->delete("/dashboard/entries/{$entry->id}")->assertNotFound();
        $this->assertDatabaseHas('portfolio_entries', ['id' => $entry->id]);
    }

    public function test_unapproved_portfolios_are_not_rendered_publicly(): void
    {
        $user = $this->admin();
        $user->portfolio()->create(['name' => 'Pending profile', 'status' => 'pending']);

        $this->get('/')->assertInertia(fn ($page) => $page->where('portfolio', null)->where('entries', []));
    }
}
