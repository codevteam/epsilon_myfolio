<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Password;
use Illuminate\Support\Str;

class PortfolioSeeder extends Seeder
{
    public function run(): void
    {
        $email = config('cms.admin_email');
        if (! is_string($email) || $email === '') {
            $this->command?->warn('CMS_ADMIN_EMAIL is not configured; portfolio seed skipped.');

            return;
        }

        $owner = User::query()->where('email', $email)->first();
        if (! $owner) {
            $owner = User::query()->create([
                'name' => 'Hossain Sanadgol',
                'email' => $email,
                'password' => Str::password(64),
            ]);
            $owner->sendEmailVerificationNotification();
            Password::sendResetLink(['email' => $email]);
        }
        $owner->forceFill(['role' => 'platform_admin', 'status' => 'approved'])->save();
        if ($owner->portfolio()->exists()) {
            $owner->portfolio()->update(['slug' => 'hossain-sanadgol', 'status' => 'approved']);

            return;
        }

        $portfolio = $owner->portfolio()->create([
            'name' => 'Hossain Sanadgol',
            'slug' => 'hossain-sanadgol',
            'title' => 'Vue.js Developer',
            'title_fa' => 'توسعه‌دهندهٔ Vue.js',
            'title_en' => 'Vue.js Developer',
            'bio' => 'توسعه‌دهندهٔ نرم‌افزار و سازندهٔ ابزارهای متن‌باز برای Vue 3 و Nuxt 3. تمرکز فعلی من روی datepicker چندتقویمی با پشتیبانی از تقویم‌های جلالی، میلادی و چند گاه‌شماری دیگر است.',
            'bio_en' => 'Software developer building open-source tools for Vue 3 and Nuxt 3. Current work focuses on a multi-calendar datepicker supporting Jalali, Gregorian, and several other calendar systems.',
            'avatar_url' => 'https://avatars.githubusercontent.com/u/14320395?v=4',
            'github_url' => 'https://github.com/h-sanadgol',
            'website_url' => 'https://hsanadgol.ir/',
            'theme' => 'myfolio',
            'status' => 'approved',
        ]);

        $portfolio->entries()->createMany([
            [
                'kind' => 'opensource', 'title' => 'Vue 3 Multi Calendar Datepicker',
                'subtitle' => 'Vue 3 and Nuxt 3 component · MIT',
                'summary' => 'کامپوننت انتخاب تاریخ قابل‌سفارشی‌سازی با پشتیبانی از تقویم‌های جلالی، میلادی، هجری، عبری، تایلندی و چینی؛ همراه با انتخاب بازه، زمان و تاریخ‌وزمان.',
                'year' => 2026, 'repository_url' => 'https://github.com/h-sanadgol/vue3-multi-calendar-datepicker',
                'url' => 'https://github.com/h-sanadgol/vue3-multi-calendar-datepicker',
                'technologies' => ['Vue 3', 'Nuxt 3', 'JavaScript', 'TypeScript', 'MIT'], 'featured' => true,
            ],
            [
                'kind' => 'opensource', 'title' => 'Vue 3 Persian Datepicker',
                'subtitle' => 'Fork of alireza-ab/vue3-persian-datepicker · MIT',
                'summary' => 'مخزن عمومی fork‌شده برای انتخاب تاریخ در Vue 3؛ به‌عنوان fork معرفی شده تا با پروژهٔ اصلی اشتباه نشود.',
                'year' => 2026, 'repository_url' => 'https://github.com/h-sanadgol/vue3-persian-datepicker',
                'technologies' => ['Vue 3', 'TypeScript', 'MIT'],
            ],
            [
                'kind' => 'project', 'title' => 'Tap30', 'subtitle' => 'Public GitHub repository',
                'summary' => 'مخزن عمومی در GitHub. توضیح یا مستندات کافی برای معرفی دقیق‌تر محتوای آن در دسترس نیست.',
                'year' => 2017, 'repository_url' => 'https://github.com/h-sanadgol/tap30',
                'technologies' => ['JavaScript'],
            ],
        ]);

        $portfolio->skills()->createMany([
            ['name' => 'Vue 3', 'group_name' => 'Frameworks'],
            ['name' => 'Nuxt 3', 'group_name' => 'Frameworks'],
            ['name' => 'JavaScript', 'group_name' => 'Languages'],
            ['name' => 'TypeScript', 'group_name' => 'Languages'],
            ['name' => 'Multi-calendar date selection', 'group_name' => 'Product focus'],
            ['name' => 'Open-source software', 'group_name' => 'Product focus'],
        ]);
    }
}
