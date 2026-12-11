<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('portfolios', function (Blueprint $table) {
            if (! Schema::hasColumn('portfolios', 'title_fa')) {
                $table->string('title_fa')->nullable();
            }
            if (! Schema::hasColumn('portfolios', 'title_en')) {
                $table->string('title_en')->nullable();
            }
        });
    }

    public function down(): void
    {
        Schema::table('portfolios', function (Blueprint $table) {
            if (Schema::hasColumn('portfolios', 'title_fa')) {
                $table->dropColumn('title_fa');
            }
            if (Schema::hasColumn('portfolios', 'title_en')) {
                $table->dropColumn('title_en');
            }
        });
    }
};
