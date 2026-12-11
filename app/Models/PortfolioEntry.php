<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class PortfolioEntry extends Model
{
    protected $fillable = ['kind', 'title', 'subtitle', 'summary', 'year', 'url', 'repository_url', 'technologies', 'featured', 'sort_order'];

    protected function casts(): array
    {
        return ['technologies' => 'array', 'featured' => 'boolean'];
    }

    public function portfolio(): BelongsTo
    {
        return $this->belongsTo(Portfolio::class);
    }
}
