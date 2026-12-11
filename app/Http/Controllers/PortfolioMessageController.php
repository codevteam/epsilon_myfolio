<?php

namespace App\Http\Controllers;

use App\Models\Portfolio;
use App\Models\PortfolioMessage;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;

class PortfolioMessageController extends Controller
{
    public function store(Request $request, string $slug): RedirectResponse
    {
        $data = $request->validate([
            'sender_name' => ['required', 'string', 'max:120'],
            'sender_email' => ['required', 'email', 'max:255'],
            'body' => ['required', 'string', 'min:10', 'max:5000'],
            'website' => ['nullable', 'string', 'max:0'],
        ]);

        $portfolio = Portfolio::query()->where('status', 'approved')
            ->whereHas('user', fn ($query) => $query->where('status', 'approved'))
            ->where(fn ($query) => $query->where('slug', $slug)->orWhereHas('aliases', fn ($aliases) => $aliases->where('slug', $slug)))
            ->firstOrFail();
        $portfolio->messages()->create([
            'sender_name' => $data['sender_name'],
            'sender_email' => $data['sender_email'],
            'body' => $data['body'],
        ]);

        return back()->with('success', 'Your message has been sent to the resume owner.');
    }

    public function markRead(Request $request, PortfolioMessage $message): RedirectResponse
    {
        abort_unless($message->portfolio->user_id === $request->user()->id, 404);
        $message->update(['read_at' => $message->read_at ? null : now()]);

        return back()->with('success', 'Message updated.');
    }
}
