<script setup lang="ts">
import { Head } from '@inertiajs/vue3';
import { computed } from 'vue';

const props = defineProps<{ locale: 'fa' | 'en'; slug: string }>();
const isFa = computed(() => props.locale === 'fa');
</script>

<template>
    <Head :title="isFa ? 'استودیو — مطالعهٔ موردی نمایشی' : 'Studio — Demonstration case study'">
        <meta name="description" :content="isFa ? 'مطالعهٔ موردی مفهومی پروژهٔ نمایشی استودیو.' : 'A concept case study for the Studio demonstration project.'" />
        <meta property="og:title" :content="isFa ? 'استودیو؛ تجربه‌ای برای وب انسانی‌تر' : 'Studio — a more human web experience'" />
        <meta property="og:type" content="article" />
    </Head>
    <main class="folio case-page" :dir="isFa ? 'rtl' : 'ltr'" :lang="locale">
        <header class="topbar case-topbar"><a class="wordmark" :href="`/${locale}`"><span class="mark">m<span>.</span></span><span class="wordmark-name">myfolio</span></a><a class="resume-link" :href="`/${locale}#projects`">{{ isFa ? 'بازگشت به نمونه‌کارها' : 'Back to portfolio' }} <span class="arrow">↗</span></a></header>
        <article class="case-page-content section-wrap">
            <p class="eyebrow">{{ isFa ? 'مطالعهٔ مفهومی · پروژهٔ نمایشی' : 'Concept study · Demonstration project' }}</p>
            <h1>{{ isFa ? 'استودیو؛ تجربه‌ای برای وب انسانی‌تر' : 'Studio — a more human web experience' }}</h1>
            <p class="project-overlay-lead">{{ isFa ? 'روایتی روشن و تعاملی برای معرفی یک محصول دیجیتال؛ با تمرکز بر محتوا، ریتم و جزئیات.' : 'A considered, interactive story for introducing a digital product, shaped around content, rhythm and detail.' }}</p>
            <div class="project-overlay-art art--one"><div class="art-window"><div class="window-top"><i></i><i></i><i></i><span>STUDIO / 01</span></div><div class="window-body"><span class="art-kicker">A MORE HUMAN WEB</span><strong>Ideas<br />in motion<span>.</span></strong><div class="art-shapes"><i></i><i></i><i></i></div></div></div></div>
            <div class="case-study-grid">
                <section><h2>{{ isFa ? 'نمای کلی' : 'Overview' }}</h2><p>{{ isFa ? 'یک تجربهٔ نمونه برای نشان‌دادن پیوند روایت محصول با تعاملات ظریف رابط.' : 'A demonstration experience exploring the relationship between product storytelling and subtle interface interaction.' }}</p></section>
                <section><h2>{{ isFa ? 'چالش' : 'Challenge' }}</h2><p>{{ isFa ? 'چطور می‌توان محصول را با وضوح معرفی کرد و هم‌زمان تجربه‌ای متمایز ساخت؟' : 'How might a product be introduced with clarity while still creating a distinctive experience?' }}</p></section>
                <section><h2>{{ isFa ? 'نقش و رویکرد' : 'Role & approach' }}</h2><p>{{ isFa ? 'مطالعهٔ مفهومی طراحی محصول؛ از ساختار محتوا تا نمونهٔ تعاملی و پرداخت بصری.' : 'A product design concept spanning content structure, interaction prototype and visual craft.' }}</p></section>
                <section><h2>{{ isFa ? 'فناوری‌ها' : 'Technology' }}</h2><p>Vue 3 · TypeScript · CSS 3D</p></section>
                <section><h2>{{ isFa ? 'نتیجه' : 'Outcome' }}</h2><p>{{ isFa ? 'این صفحه نمونهٔ نمایشی است؛ نتیجهٔ عددی یا ادعای عملکرد واقعی به آن نسبت داده نشده است.' : 'This is a demonstration concept; no real-world metrics or performance claims are implied.' }}</p></section>
            </div>
            <a class="button button--primary case-back" :href="`/${locale}#projects`">{{ isFa ? 'بازگشت به نمونه‌کارها' : 'Back to selected work' }} <span>↗</span></a>
        </article>
    </main>
</template>
