<?php

namespace App\Http\Controllers;

use App\Models\Portfolio;
use App\Models\PortfolioAlias;
use App\Models\PortfolioEntry;
use App\Models\PortfolioSkill;
use App\Models\User;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;
use Inertia\Inertia;
use Inertia\Response;

class PortfolioController extends Controller
{
    public function show(): Response
    {
        return Inertia::render('Welcome', [
            'portfolio' => null,
            'entries' => [],
            'skills' => [],
            'portfolios' => Portfolio::query()->where('status', 'approved')
                ->whereHas('user', fn ($query) => $query->where('status', 'approved'))
                ->whereNotNull('slug')->orderByDesc('updated_at')->limit(12)
                ->get(['id', 'slug', 'name', 'title', 'title_fa', 'title_en', 'avatar_url']),
        ]);
    }

    public function showBySlug(string $slug): Response
    {
        $portfolio = Portfolio::query()->where('status', 'approved')
            ->whereHas('user', fn ($query) => $query->where('status', 'approved'))
            ->where(fn ($query) => $query->where('slug', $slug)->orWhereHas('aliases', fn ($aliases) => $aliases->where('slug', $slug)))
            ->with(['entries', 'skills'])->firstOrFail();

        return $this->renderPortfolio($portfolio);
    }

    private function renderPortfolio(?Portfolio $portfolio): Response
    {
        return Inertia::render('Welcome', [
            'portfolio' => $portfolio,
            'entries' => $portfolio?->entries ?? [],
            'skills' => $portfolio?->skills ?? [],
        ]);
    }

    public function dashboard(Request $request): Response
    {
        $user = $request->user();
        $portfolio = $this->portfolioFor($user);
        $portfolio->load(['entries', 'skills', 'aliases', 'messages']);

        return Inertia::render('Dashboard', [
            'portfolio' => $portfolio,
            'isPlatformAdmin' => $user->role === 'platform_admin',
            'accountStatus' => $user->status,
        ]);
    }

    private function portfolioFor(User $user): Portfolio
    {
        $portfolio = $user->portfolio()->first();
        if ($portfolio) {
            return $portfolio;
        }

        return $user->portfolio()->create([
            'name' => $user->name,
            'slug' => null,
            'requested_slug' => null,
            'status' => 'pending',
            'address_status' => 'not_requested',
            'theme' => 'classic',
        ]);
    }

    public function update(Request $request): RedirectResponse
    {
        $portfolio = $this->portfolioFor($request->user());
        $data = $request->validate([
            'name' => ['required', 'string', 'max:120'],
            'title' => ['nullable', 'string', 'max:180'],
            'title_fa' => ['nullable', 'string', 'max:180'],
            'title_en' => ['nullable', 'string', 'max:180'],
            'bio' => ['nullable', 'string', 'max:2000'],
            'bio_en' => ['nullable', 'string', 'max:2000'],
            'contact_email' => ['nullable', 'email', 'max:255'],
            'avatar_url' => ['nullable', 'url', 'max:2048'],
            'github_url' => ['nullable', 'url', 'max:2048'],
            'website_url' => ['nullable', 'url', 'max:2048'],
            'theme' => ['required', 'in:classic,myfolio'],
        ]);
        $portfolio->update($data);

        return back()->with('success', 'Portfolio saved.');
    }

    public function requestAddress(Request $request): RedirectResponse
    {
        $portfolio = $this->portfolioFor($request->user());
        abort_if($portfolio->slug, 422, 'An address has already been approved for this resume.');
        $data = $request->validate([
            'requested_slug' => ['required', 'string', 'max:80', 'regex:/^[a-z0-9]+(?:-[a-z0-9]+)*$/D', Rule::unique('portfolios', 'slug'), Rule::unique('portfolios', 'requested_slug'), Rule::unique('portfolio_aliases', 'slug'),
                function (string $attribute, mixed $value, \Closure $fail): void {
                    if (in_array($value, ['login', 'logout', 'register', 'dashboard', 'admin', 'u', 'fa', 'en', 'email', 'password', 'resume', 'resume.pdf'], true)) {
                        $fail('This address is reserved by the platform.');
                    }
                },
            ],
        ]);
        $hasBasics = filled($portfolio->title_fa) || filled($portfolio->title) || filled($portfolio->title_en);
        abort_unless($hasBasics && filled($portfolio->bio) && $portfolio->entries()->exists() && $portfolio->skills()->exists(), 422, 'Complete your profile, add at least one project and one skill before requesting an address.');
        $portfolio->update(['requested_slug' => $data['requested_slug'], 'address_status' => 'pending']);

        return back()->with('success', 'Address request sent for review.');
    }

    public function storeAlias(Request $request): RedirectResponse
    {
        $portfolio = $this->portfolioFor($request->user());
        $data = $request->validate([
            'slug' => ['required', 'string', 'max:80', 'regex:/^[a-z0-9]+(?:-[a-z0-9]+)*$/D',
                Rule::unique('portfolios', 'slug'), Rule::unique('portfolio_aliases', 'slug'),
            ],
        ]);
        $portfolio->aliases()->create($data);

        return back()->with('success', 'Address alias added.');
    }

    public function deleteAlias(Request $request, PortfolioAlias $alias): RedirectResponse
    {
        abort_unless($alias->portfolio->user_id === $request->user()->id, 404);
        $alias->delete();

        return back()->with('success', 'Address alias removed.');
    }

    public function storeEntry(Request $request): RedirectResponse
    {
        $data = $this->validatedEntry($request);
        $data['technologies'] = collect(explode(',', $data['technologies'] ?? ''))->map(fn ($value) => trim($value))->filter()->values()->all();
        $this->portfolioFor($request->user())->entries()->create($data);

        return back()->with('success', 'Entry added.');
    }

    public function updateEntry(Request $request, PortfolioEntry $entry): RedirectResponse
    {
        abort_unless($entry->portfolio->user_id === $request->user()->id, 404);
        $data = $this->validatedEntry($request);
        $data['technologies'] = collect(explode(',', $data['technologies'] ?? ''))->map(fn ($value) => trim($value))->filter()->values()->all();
        $entry->update($data);

        return back()->with('success', 'Entry updated.');
    }

    private function validatedEntry(Request $request): array
    {
        return $request->validate([
            'kind' => ['required', 'in:project,opensource,work,writing,learning,certificate,achievement'],
            'title' => ['required', 'string', 'max:180'],
            'subtitle' => ['nullable', 'string', 'max:180'],
            'summary' => ['nullable', 'string', 'max:3000'],
            'year' => ['nullable', 'integer', 'between:1900,2100'],
            'url' => ['nullable', 'url', 'max:2048'],
            'repository_url' => ['nullable', 'url', 'max:2048'],
            'technologies' => ['nullable', 'string', 'max:1000'],
        ]);
    }

    public function deleteEntry(Request $request, PortfolioEntry $entry): RedirectResponse
    {
        abort_unless($entry->portfolio->user_id === $request->user()->id, 404);
        $entry->delete();

        return back()->with('success', 'Entry removed.');
    }

    public function storeSkill(Request $request): RedirectResponse
    {
        $data = $request->validate(['name' => ['required', 'string', 'max:120'], 'group_name' => ['nullable', 'string', 'max:120']]);
        $this->portfolioFor($request->user())->skills()->create($data);

        return back()->with('success', 'Skill added.');
    }

    public function deleteSkill(Request $request, PortfolioSkill $skill): RedirectResponse
    {
        abort_unless($skill->portfolio->user_id === $request->user()->id, 404);
        $skill->delete();

        return back()->with('success', 'Skill removed.');
    }
}
