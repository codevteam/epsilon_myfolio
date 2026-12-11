<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('portfolios', function (Blueprint $table) {
            $table->string('requested_slug')->nullable()->unique()->after('slug');
            $table->string('address_status')->default('not_requested')->after('status');
        });

        // Customers must request a root-level address after completing their resume.
        DB::table('portfolios')->where('status', 'pending')->whereNotIn('user_id', function ($query) {
            $query->select('id')->from('users')->where('role', 'platform_admin');
        })->update(['slug' => null, 'address_status' => 'not_requested']);
        DB::table('portfolios')->whereNotNull('slug')->update(['address_status' => 'approved']);
    }

    public function down(): void
    {
        Schema::table('portfolios', function (Blueprint $table) {
            $table->dropUnique(['requested_slug']);
            $table->dropColumn(['requested_slug', 'address_status']);
        });
    }
};
