<script setup lang="ts">
import { Head } from '@inertiajs/vue3';
import { computed, ref } from 'vue';

type ModuleKey = 'dashboard' | 'profile' | 'posts' | 'translations' | 'taxonomy' | 'skills' | 'media' | 'messages' | 'settings' | 'preview';
const active = ref<ModuleKey>('dashboard');
const menuOpen = ref(false);
const locale = ref<'fa' | 'en'>(document.documentElement.lang === 'en' ? 'en' : 'fa');
const dark = ref(document.documentElement.classList.contains('dark'));
const fa = computed(() => locale.value === 'fa');
const items: Array<{ key: ModuleKey; icon: string; fa: string; en: string }> = [
    { key: 'dashboard', icon: '⌂', fa: 'نمای کلی', en: 'Overview' },
    { key: 'profile', icon: '◉', fa: 'پروفایل', en: 'Profile' },
    { key: 'posts', icon: '▤', fa: 'نوشته‌ها و تایم‌لاین', en: 'Posts & timeline' },
    { key: 'translations', icon: '文', fa: 'ترجمه‌ها', en: 'Translations' },
    { key: 'taxonomy', icon: '◇', fa: 'دسته‌ها و برچسب‌ها', en: 'Categories & tags' },
    { key: 'skills', icon: '⌘', fa: 'مهارت‌ها و فناوری‌ها', en: 'Skills & technologies' },
    { key: 'media', icon: '▧', fa: 'رسانه‌ها', en: 'Media library' },
    { key: 'messages', icon: '✉', fa: 'پیام‌ها', en: 'Messages' },
    { key: 'settings', icon: '⚙', fa: 'تنظیمات و SEO', en: 'Settings & SEO' },
    { key: 'preview', icon: '↗', fa: 'پیش‌نمایش سایت', en: 'Preview website' },
];
const current = computed(() => items.find((item) => item.key === active.value)!);
const title = computed(() => fa.value ? current.value.fa : current.value.en);
const descriptions: Record<ModuleKey, [string, string]> = {
    dashboard: ['خلاصه‌ای از وضعیت محتوای Myfolio.', 'A quick view of your Myfolio content.'],
    profile: ['هویت حرفه‌ای و اطلاعات نمایش‌داده‌شده در سایت را مدیریت کنید.', 'Manage the professional identity shown across your site.'],
    posts: ['پروژه‌ها، تجربه‌ها و نوشته‌ها را در یک مسیر منظم مدیریت کنید.', 'Manage projects, experience and writing in one place.'],
    translations: ['محتوای فارسی و انگلیسی هر نوشته را کنار هم تکمیل کنید.', 'Complete Persian and English content side by side.'],
    taxonomy: ['ساختار دسته‌ها و برچسب‌های محتوای خود را سامان دهید.', 'Organize your content with categories and tags.'],
    skills: ['مهارت‌ها و فناوری‌های قابل‌نمایش در پروفایل را تنظیم کنید.', 'Choose which skills and technologies appear on your profile.'],
    media: ['تصاویر و فایل‌های مورد استفاده در سایت را مدیریت کنید.', 'Manage images and files used across the site.'],
    messages: ['درخواست‌های همکاری و پیام‌های دریافتی را پیگیری کنید.', 'Review collaboration requests and incoming messages.'],
    settings: ['عنوان سایت، اطلاعات SEO و تنظیمات نمایش را ویرایش کنید.', 'Edit site title, SEO information and display settings.'],
    preview: ['نمای عمومی سایت را در زبان انتخابی ببینید.', 'Preview the public site in your selected language.'],
};
const description = computed(() => descriptions[active.value][fa.value ? 0 : 1]);
const changeLocale = () => { locale.value = fa.value ? 'en' : 'fa'; document.documentElement.lang = locale.value; document.documentElement.dir = fa.value ? 'rtl' : 'ltr'; };
const toggleTheme = () => { dark.value = !dark.value; document.documentElement.classList.toggle('dark', dark.value); localStorage.setItem('appearance', dark.value ? 'dark' : 'light'); };
const setModule = (key: ModuleKey) => { active.value = key; menuOpen.value = false; };
</script>

<template>
    <Head :title="`${title} — Myfolio CMS`" />
    <div class="cms" :dir="fa ? 'rtl' : 'ltr'">
        <aside class="cms-sidebar" :class="{ 'cms-sidebar--open': menuOpen }">
            <a class="cms-brand" href="/"><span class="cms-mark">m<span>.</span></span><span>myfolio<span class="cms-brand-sub">STUDIO / CMS</span></span></a>
            <p class="cms-nav-label">{{ fa ? 'مدیریت محتوا' : 'WORKSPACE' }}</p>
            <nav aria-label="CMS navigation">
                <button v-for="item in items" :key="item.key" class="cms-nav-item" :class="{ 'is-active': active === item.key }" @click="setModule(item.key)"><span class="cms-nav-icon">{{ item.icon }}</span>{{ fa ? item.fa : item.en }}<span v-if="item.key === 'messages'" class="cms-nav-count">۰</span></button>
            </nav>
            <div class="cms-sidebar-bottom"><a class="cms-nav-item" href="/"><span class="cms-nav-icon">↗</span>{{ fa ? 'مشاهدهٔ سایت' : 'View website' }}</a><div class="cms-user"><span class="cms-avatar">A</span><span><strong>Administrator</strong><small>{{ fa ? 'مدیر Myfolio' : 'Myfolio admin' }}</small></span><span class="cms-user-more">···</span></div></div>
        </aside>
        <div class="cms-main">
            <header class="cms-topbar"><button class="cms-menu-toggle" :aria-label="fa ? 'بازکردن منو' : 'Open menu'" @click="menuOpen = !menuOpen">☰</button><div class="cms-breadcrumb"><span>Myfolio</span><i>/</i><strong>{{ title }}</strong></div><div class="cms-top-actions"><button class="cms-icon-action" :aria-label="fa ? 'تغییر پوسته' : 'Toggle theme'" @click="toggleTheme">{{ dark ? '☼' : '☾' }}</button><button class="cms-locale" @click="changeLocale">{{ fa ? 'EN' : 'فا' }}</button><span class="cms-top-avatar">A</span></div></header>
            <main class="cms-content">
                <div class="cms-page-heading"><div><p class="cms-overline">{{ fa ? 'فضای کاری / MYFOLIO' : 'WORKSPACE / MYFOLIO' }}</p><h1>{{ title }}</h1><p>{{ description }}</p></div><button v-if="active === 'posts' || active === 'media' || active === 'skills'" class="cms-primary" disabled :title="fa ? 'در فاز اتصال به CMS فعال می‌شود' : 'Available when CMS actions are connected'">＋ {{ fa ? 'افزودن مورد' : 'Add new' }}</button></div>
                <template v-if="active === 'dashboard'">
                    <div class="cms-welcome"><div><span class="cms-welcome-kicker">{{ fa ? 'چهارشنبه، ۱۸ آذر ۱۴۰۵' : 'WEDNESDAY, DECEMBER 9, 2026' }}</span><h2>{{ fa ? 'فضای کار شما آماده است.' : 'Your workspace is ready.' }}</h2><p>{{ fa ? 'از اینجا می‌توانید هویت و محتوای حرفه‌ای خود را سامان دهید.' : 'Shape your professional identity and content from one calm workspace.' }}</p></div><div class="cms-welcome-orbit"><span>m.</span><i></i><b></b></div></div>
                    <section class="cms-stat-grid" :aria-label="fa ? 'آمار محتوا' : 'Content summary'"><article v-for="stat in [{fa:'نوشته‌های منتشرشده',en:'Published posts',value:'—',icon:'▤'},{fa:'پیش‌نویس‌ها',en:'Drafts',value:'—',icon:'◷'},{fa:'پیام‌های تازه',en:'New messages',value:'—',icon:'✉'}]" :key="stat.en" class="cms-stat"><span class="cms-stat-icon">{{ stat.icon }}</span><span>{{ fa ? stat.fa : stat.en }}</span><strong>{{ stat.value }}</strong><small>{{ fa ? 'پس از اتصال محتوا نمایش داده می‌شود' : 'Available when content is connected' }}</small></article></section>
                    <section class="cms-lower-grid"><article class="cms-panel cms-activity"><div class="cms-panel-heading"><div><h2>{{ fa ? 'شروع سریع' : 'Quick start' }}</h2><p>{{ fa ? 'قدم بعدی را انتخاب کنید.' : 'Choose what to work on next.' }}</p></div><span>✳</span></div><button v-for="item in items.slice(1,5)" :key="item.key" class="cms-quick-link" @click="setModule(item.key)"><span class="cms-quick-icon">{{ item.icon }}</span><span><strong>{{ fa ? item.fa : item.en }}</strong><small>{{ fa ? 'برای تکمیل هویت دیجیتال شما' : 'A step toward your digital identity' }}</small></span><i>↗</i></button></article><article class="cms-panel cms-health"><div class="cms-panel-heading"><div><h2>{{ fa ? 'وضعیت سایت' : 'Site status' }}</h2><p>{{ fa ? 'نمای کلی انتشار عمومی' : 'Public presence overview' }}</p></div><span class="cms-health-dot"></span></div><div class="cms-health-empty"><span>◌</span><strong>{{ fa ? 'هنوز محتوایی منتشر نشده' : 'Nothing published yet' }}</strong><p>{{ fa ? 'با تکمیل پروفایل و افزودن اولین نوشته شروع کنید.' : 'Complete your profile and create your first post to get started.' }}</p><button @click="setModule('profile')">{{ fa ? 'تکمیل پروفایل' : 'Complete profile' }} ↗</button></div></article></section>
                </template>
                <template v-else-if="active === 'profile' || active === 'settings'">
                    <section class="cms-panel cms-form-panel"><div class="cms-panel-heading"><div><h2>{{ active === 'profile' ? (fa ? 'اطلاعات پایه' : 'Basic information') : (fa ? 'مشخصات سایت' : 'Site details') }}</h2><p>{{ fa ? 'این اطلاعات در وب‌سایت عمومی دیده می‌شوند.' : 'This information appears on your public website.' }}</p></div><span class="cms-edit-state">{{ fa ? 'ویرایش' : 'EDITING' }}</span></div><div class="cms-form-grid"><label>{{ fa ? 'نام کامل' : 'Full name' }}<input :placeholder="fa ? 'مثلاً: نام شما' : 'e.g. Your name'" /></label><label>{{ fa ? 'عنوان حرفه‌ای' : 'Professional title' }}<input :placeholder="fa ? 'طراح محصول و توسعه‌دهنده' : 'Product designer & developer'" /></label><label class="cms-field-wide">{{ fa ? 'معرفی کوتاه' : 'Short introduction' }}<textarea rows="4" :placeholder="fa ? 'چند جمله دربارهٔ تخصص و رویکردتان…' : 'A few lines about your expertise and approach…'"></textarea></label><label>{{ fa ? 'ایمیل تماس' : 'Contact email' }}<input type="email" placeholder="hello@example.com" /></label><label>{{ fa ? 'وضعیت همکاری' : 'Availability' }}<select><option>{{ fa ? 'پذیرای فرصت‌های منتخب' : 'Open to select opportunities' }}</option><option>{{ fa ? 'در دسترس نیست' : 'Unavailable' }}</option></select></label></div><div class="cms-form-footer"><span>{{ fa ? 'تغییرات ذخیره‌نشده' : 'Unsaved changes' }}</span><button class="cms-primary" disabled>{{ fa ? 'ذخیرهٔ تغییرات' : 'Save changes' }}</button></div></section>
                </template>
                <template v-else-if="active === 'posts' || active === 'messages' || active === 'media' || active === 'skills' || active === 'taxonomy' || active === 'translations'">
                    <section class="cms-panel cms-table-panel"><div class="cms-table-toolbar"><div class="cms-search"><span>⌕</span><input :placeholder="fa ? 'جست‌وجو در محتوا…' : 'Search content…'" /></div><select><option>{{ fa ? 'همهٔ وضعیت‌ها' : 'All statuses' }}</option><option>{{ fa ? 'پیش‌نویس' : 'Draft' }}</option><option>{{ fa ? 'منتشرشده' : 'Published' }}</option></select><button class="cms-filter-button">☷ {{ fa ? 'فیلتر' : 'Filters' }}</button></div><div class="cms-table-scroll"><table><thead><tr><th>{{ fa ? 'عنوان' : 'TITLE' }}</th><th>{{ fa ? 'نوع' : 'TYPE' }}</th><th>{{ fa ? 'وضعیت' : 'STATUS' }}</th><th>{{ fa ? 'آخرین تغییر' : 'UPDATED' }}</th><th></th></tr></thead><tbody><tr><td colspan="5"><div class="cms-empty"><span>{{ active === 'messages' ? '✉' : active === 'media' ? '▧' : '▤' }}</span><strong>{{ fa ? 'هنوز موردی ثبت نشده' : 'Nothing here yet' }}</strong><p>{{ fa ? 'با افزودن اولین مورد، این فضا شکل می‌گیرد.' : 'Add your first item to start building this space.' }}</p><button class="cms-primary" disabled>＋ {{ fa ? 'افزودن مورد' : 'Add item' }}</button></div></td></tr></tbody></table></div><footer class="cms-table-footer"><span>{{ fa ? 'نمایش ۰ مورد' : 'Showing 0 items' }}</span><div><button disabled>←</button><span>1</span><button disabled>→</button></div></footer></section>
                </template>
                <template v-else>
                    <section class="cms-panel cms-preview-panel"><div class="cms-preview-bar"><span><i></i><i></i><i></i></span><span>myfolio.design / {{ fa ? 'پیش‌نمایش' : 'preview' }}</span><span>{{ fa ? 'پیش‌نمایش' : 'PREVIEW' }}</span></div><div class="cms-preview-empty"><span class="cms-mark">m<span>.</span></span><h2>{{ fa ? 'هویت دیجیتال شما، با نگاه شما.' : 'Your digital identity, your point of view.' }}</h2><p>{{ fa ? 'پس از انتشار محتوا، پیش‌نمایش کامل در اینجا نمایش داده می‌شود.' : 'A full preview will appear here after you publish content.' }}</p><button class="cms-primary" @click="setModule('posts')">{{ fa ? 'مدیریت نوشته‌ها' : 'Manage posts' }} ↗</button></div></section>
                </template>
                <footer class="cms-footer"><span>MYFOLIO CMS</span><span>{{ fa ? 'ساخته‌شده برای روایت حرفه‌ای شما' : 'Made for your professional story' }}</span></footer>
            </main>
        </div>
    </div>
</template>
