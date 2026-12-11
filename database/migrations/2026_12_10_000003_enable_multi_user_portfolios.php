<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;
use Illuminate\Support\Str;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('users', function (Blueprint $table) {
            $table->string('role')->default('portfolio_owner')->after('password');
            $table->string('status')->default('pending')->after('role');
        });

        Schema::table('portfolios', function (Blueprint $table) {
            $table->string('slug')->nullable()->unique()->after('user_id');
        });

        Schema::create('portfolio_aliases', function (Blueprint $table) {
            $table->id();
            $table->foreignId('portfolio_id')->constrained()->cascadeOnDelete();
            $table->string('slug')->unique();
            $table->timestamps();
        });

        Schema::create('moderation_events', function (Blueprint $table) {
            $table->id();
            $table->foreignId('actor_id')->constrained('users')->cascadeOnDelete();
            $table->morphs('subject');
            $table->string('old_status')->nullable();
            $table->string('new_status');
            $table->string('reason', 500)->nullable();
            $table->timestamps();
        });

        $adminEmail = config('cms.admin_email');
        if (is_string($adminEmail) && $adminEmail !== '') {
            DB::table('users')->whereRaw('LOWER(email) = ?', [Str::lower($adminEmail)])
                ->update(['role' => 'platform_admin', 'status' => 'approved']);
        }

        foreach (DB::table('portfolios')->orderBy('id')->get(['id', 'name']) as $portfolio) {
            $base = Str::slug($portfolio->name) ?: 'resume';
            $slug = $base;
            $suffix = 2;
            while (DB::table('portfolios')->where('slug', $slug)->exists()) {
                $slug = $base.'-'.$suffix++;
            }
            DB::table('portfolios')->where('id', $portfolio->id)->update(['slug' => $slug]);
        }
    }

    public function down(): void
    {
        Schema::dropIfExists('moderation_events');
        Schema::dropIfExists('portfolio_aliases');
        Schema::table('portfolios', fn (Blueprint $table) => $table->dropUnique(['slug']));
        Schema::table('portfolios', fn (Blueprint $table) => $table->dropColumn('slug'));
        Schema::table('users', function (Blueprint $table) {
            $table->dropColumn(['status', 'role']);
        });
    }
};
