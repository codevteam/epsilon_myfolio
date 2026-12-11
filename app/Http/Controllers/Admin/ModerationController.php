<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\ModerationEvent;
use App\Models\Portfolio;
use App\Models\PortfolioMessage;
use App\Models\User;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\Rule;
use Inertia\Inertia;
use Inertia\Response;

class ModerationController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('Admin/Moderation', [
            'currentUserId' => request()->user()->id,
            'users' => User::query()->with('portfolio:id,user_id,name,slug,requested_slug,address_status,status,theme')
                ->orderByRaw("CASE status WHEN 'pending' THEN 0 WHEN 'blocked' THEN 1 ELSE 2 END")
                ->latest()->get(['id', 'name', 'email', 'role', 'status', 'email_verified_at', 'created_at']),
            'events' => ModerationEvent::query()->with('actor:id,name')->latest()->limit(30)->get(),
            'messages' => PortfolioMessage::query()->with('portfolio:id,name,slug')->latest()->limit(100)->get(),
        ]);
    }

    public function updateUserStatus(Request $request, User $user): RedirectResponse
    {
        abort_if($user->is($request->user()), 422, 'You cannot change your own account status.');
        $data = $this->validateStatus($request);
        if ($user->role === 'platform_admin' && $data['status'] === 'blocked') {
            abort_if(User::query()->where('role', 'platform_admin')->where('status', 'approved')->whereKeyNot($user->id)->doesntExist(), 422, 'At least one approved platform administrator must remain.');
        }

        DB::transaction(function () use ($request, $user, $data): void {
            $oldStatus = $user->status;
            $user->update(['status' => $data['status']]);
            ModerationEvent::query()->create([
                'actor_id' => $request->user()->id,
                'subject_type' => User::class,
                'subject_id' => $user->id,
                'old_status' => $oldStatus,
                'new_status' => $data['status'],
                'reason' => $data['reason'] ?? null,
            ]);
        });

        return back()->with('success', 'Account status updated.');
    }

    public function updatePortfolioStatus(Request $request, Portfolio $portfolio): RedirectResponse
    {
        $data = $this->validateStatus($request);

        DB::transaction(function () use ($request, $portfolio, $data): void {
            $oldStatus = $portfolio->status;
            $portfolio->update(['status' => $data['status']]);
            ModerationEvent::query()->create([
                'actor_id' => $request->user()->id,
                'subject_type' => Portfolio::class,
                'subject_id' => $portfolio->id,
                'old_status' => $oldStatus,
                'new_status' => $data['status'],
                'reason' => $data['reason'] ?? null,
            ]);
        });

        return back()->with('success', 'Resume status updated.');
    }

    public function updateAddressStatus(Request $request, Portfolio $portfolio): RedirectResponse
    {
        $data = $request->validate([
            'status' => ['required', Rule::in(['approved', 'rejected'])],
            'reason' => [Rule::requiredIf($request->input('status') === 'rejected'), 'nullable', 'string', 'min:5', 'max:500'],
        ]);
        abort_unless($portfolio->requested_slug, 422, 'This resume has no pending address request.');

        DB::transaction(function () use ($request, $portfolio, $data): void {
            $oldStatus = $portfolio->address_status;
            $portfolio->update($data['status'] === 'approved'
                ? ['slug' => $portfolio->requested_slug, 'requested_slug' => null, 'address_status' => 'approved']
                : ['requested_slug' => null, 'address_status' => 'rejected']);
            ModerationEvent::query()->create([
                'actor_id' => $request->user()->id,
                'subject_type' => Portfolio::class,
                'subject_id' => $portfolio->id,
                'old_status' => $oldStatus,
                'new_status' => 'address_'.$data['status'],
                'reason' => $data['reason'] ?? null,
            ]);
        });

        return back()->with('success', 'Address request reviewed.');
    }

    public function updateUserRole(Request $request, User $user): RedirectResponse
    {
        abort_if($user->is($request->user()), 422, 'You cannot change your own role.');
        $data = $request->validate([
            'role' => ['required', Rule::in(['platform_admin', 'portfolio_owner'])],
            'reason' => ['required', 'string', 'min:5', 'max:500'],
        ]);

        if ($user->role === 'platform_admin' && $data['role'] === 'portfolio_owner') {
            abort_if(User::query()->where('role', 'platform_admin')->where('status', 'approved')->whereKeyNot($user->id)->doesntExist(), 422, 'At least one approved platform administrator must remain.');
        }

        DB::transaction(function () use ($request, $user, $data): void {
            $oldRole = $user->role;
            $user->update(['role' => $data['role']]);
            ModerationEvent::query()->create([
                'actor_id' => $request->user()->id,
                'subject_type' => User::class,
                'subject_id' => $user->id,
                'old_status' => $oldRole,
                'new_status' => $data['role'],
                'reason' => $data['reason'],
            ]);
        });

        return back()->with('success', 'Account role updated.');
    }

    private function validateStatus(Request $request): array
    {
        return $request->validate([
            'status' => ['required', Rule::in(['approved', 'blocked'])],
            'reason' => [Rule::requiredIf($request->input('status') === 'blocked'), 'nullable', 'string', 'min:5', 'max:500'],
        ]);
    }
}
