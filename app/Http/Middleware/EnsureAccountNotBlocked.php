<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class EnsureAccountNotBlocked
{
    public function handle(Request $request, Closure $next): Response
    {
        abort_if($request->user()?->status === 'blocked', 403, 'This account has been blocked.');

        return $next($request);
    }
}
