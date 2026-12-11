<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Portfolio extends Model
{
    protected $fillable = ['name', 'slug', 'requested_slug', 'address_status', 'title', 'title_fa', 'title_en', 'bio', 'bio_en', 'contact_email', 'avatar_url', 'github_url', 'website_url', 'theme', 'status'];

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    public function entries(): HasMany
    {
        return $this->hasMany(PortfolioEntry::class)->orderBy('sort_order')->orderByDesc('year');
    }

    public function skills(): HasMany
    {
        return $this->hasMany(PortfolioSkill::class)->orderBy('sort_order')->orderBy('name');
    }

    public function aliases(): HasMany
    {
        return $this->hasMany(PortfolioAlias::class);
    }

    public function messages(): HasMany
    {
        return $this->hasMany(PortfolioMessage::class)->latest();
    }
}
