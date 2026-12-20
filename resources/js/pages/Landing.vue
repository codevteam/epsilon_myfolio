<script setup lang="ts">
import { Head } from '@inertiajs/vue3';

type PortfolioCard = { id: number; slug: string; name: string; title: string; title_fa: string | null; title_en: string | null; avatar_url: string | null };
defineProps<{ portfolios: PortfolioCard[] }>();
</script>

<template>
    <Head title="AboutMy — هر آنچه منم" />
    <main class="landing" dir="rtl">
        <header class="landing-nav">
            <a class="wordmark" href="/">About<span>My</span></a>
            <nav><a href="#how">چطور کار می‌کند</a><a href="#people">رزومه‌ها</a><a href="/login">ورود</a><a class="nav-cta" href="/register">ساخت رزومه</a></nav>
        </header>
        <section class="hero">
            <p class="eyebrow">AboutMy · هر آنچه منم</p>
            <h1>هر آنچه منم،<br /><em>در یک صفحه.</em></h1>
            <p class="hero-copy">مهارت‌ها، مسیر و شخصیتت را در یک صفحهٔ حرفه‌ای روایت کن. محتوایت را مرحله‌به‌مرحله کامل کن، پوسته‌ات را انتخاب کن و پس از بررسی، با نشانی خودت منتشرش کن.</p>
            <div class="hero-actions"><a class="primary" href="/register">شروع ساخت رزومه <span>↗</span></a><a class="secondary" href="#how">آشنایی با روند <span>↓</span></a></div>
            <div class="hero-note"><span class="note-dot"></span> هر رزومه پس از تکمیل و تأیید، در نشانی مستقل منتشر می‌شود.</div>
            <div class="hero-index"><span>ABOUTMY / 01</span><span>ساخت · بازبینی · انتشار</span></div>
        </section>
        <section id="how" class="steps">
            <div class="section-heading"><p>روند کار</p><h2>از ساخت تا انتشار،<br />قدم‌به‌قدم همراهت هستیم.</h2></div>
            <article><b>۰۱</b><h3>حساب بساز</h3><p>ثبت‌نام کن و ایمیلت را تأیید کن تا فضای شخصی‌ات آماده شود.</p></article>
            <article><b>۰۲</b><h3>رزومه را کامل کن</h3><p>راهنمای پنل برای افزودن معرفی، مهارت‌ها و تجربه‌ها کنارت است.</p></article>
            <article><b>۰۳</b><h3>نشانی بخواه</h3><p>نشانی دلخواهت را درخواست کن؛ پس از بررسی، همان نشانی به رزومه‌ات تعلق می‌گیرد.</p></article>
        </section>
        <section id="people" class="people">
            <div class="people-heading"><div><p>جامعهٔ AboutMy</p><h2>صفحه‌های منتشرشده</h2></div><span>هر صفحه با نشانی مستقل صاحب آن</span></div>
            <div v-if="portfolios.length" class="people-grid">
                <a v-for="person in portfolios" :key="person.id" :href="`/${person.slug}`" class="person-card">
                    <img v-if="person.avatar_url" :src="person.avatar_url" alt="" /><span v-else class="avatar-fallback">{{ person.name.slice(0, 1) }}</span>
                    <span class="person-info"><strong>{{ person.name }}</strong><small>{{ person.title_fa || person.title || person.title_en || 'رزومهٔ حرفه‌ای' }}</small></span><span class="person-arrow">↗</span>
                </a>
            </div>
            <div v-else class="empty-community"><span>به‌زودی</span><p>رزومه‌های تأییدشدهٔ اعضا اینجا نمایش داده می‌شوند.</p></div>
        </section>
        <footer><a class="wordmark" href="/">About<span>My</span></a><span>هر آنچه منم، در یک صفحه.</span><a href="/register">ساخت صفحهٔ من ↗</a></footer>
    </main>
</template>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Vazirmatn:wght@300;400;500;600;700&display=swap');
.landing{--ink:#f3f2ee;--muted:#a9aaa5;--line:#30332d;--mint:#c8f36b;background:#111310}
.landing{--ink:#f3f2ee;--muted:#989a9a;--line:#303434;--mint:#81d6bd;min-height:100vh;background:#111414;color:var(--ink);font-family:'Vazirmatn','DM Sans',sans-serif}.landing-nav{height:82px;padding:0 7vw;display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #ffffff0d}.wordmark{font-family:'DM Sans',sans-serif;font-size:25px;font-weight:700;letter-spacing:-1.5px;color:var(--ink);text-decoration:none;direction:ltr}.wordmark span{color:var(--mint)}.landing-nav nav{display:flex;align-items:center;gap:34px}.landing-nav nav a,.secondary{color:#c2c5c2;text-decoration:none;font-size:13px}.nav-cta{padding:10px 18px;border:1px solid #555e5b}.hero{position:relative;padding:120px 14vw 90px;min-height:580px;border-bottom:1px solid var(--line);background:radial-gradient(ellipse at 18% 25%,#28463d42,transparent 45%)}.eyebrow,.section-heading>p,.people-heading p{color:var(--mint);font-size:12px;letter-spacing:.04em}.hero h1{font-size:clamp(40px,6.2vw,80px);line-height:1.35;font-weight:400;letter-spacing:-2px;margin:24px 0}.hero h1 em{font-style:normal;color:var(--mint)}.hero-copy{max-width:570px;color:#b1b5b2;line-height:2;font-size:15px}.hero-actions{display:flex;align-items:center;gap:30px;margin-top:35px}.primary{background:var(--mint);color:#11211d;text-decoration:none;padding:15px 23px;font-weight:600;font-size:13px}.primary span{margin-right:20px}.secondary span{margin-right:8px}.hero-note{margin-top:42px;color:var(--muted);font-size:11px;display:flex;align-items:center;gap:9px}.note-dot{height:7px;width:7px;border-radius:50%;background:var(--mint)}.hero-index{position:absolute;bottom:28px;left:7vw;right:7vw;display:flex;justify-content:space-between;color:#767b78;font-size:10px;letter-spacing:.12em}.steps{padding:95px 14vw;display:grid;grid-template-columns:1.5fr 1fr 1fr 1fr;gap:30px;border-bottom:1px solid var(--line)}.section-heading h2,.people-heading h2{font-size:29px;font-weight:400;line-height:1.6;margin:10px 0}.steps article{border-top:1px solid #59615d;padding-top:18px;margin-top:18px}.steps article b{font:12px 'DM Sans';color:var(--mint)}.steps article h3{font-size:17px;font-weight:500}.steps article p{color:var(--muted);font-size:12px;line-height:1.9}.people{padding:75px 14vw 100px}.people-heading{display:flex;align-items:end;justify-content:space-between;margin-bottom:28px}.people-heading>span{font-size:11px;color:var(--muted)}.people-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:12px}.person-card{display:flex;align-items:center;gap:15px;padding:17px;border:1px solid var(--line);color:var(--ink);text-decoration:none}.person-card:hover{border-color:#72bca7}.person-card img,.avatar-fallback{height:44px;width:44px;object-fit:cover;border-radius:50%;background:#29312f;display:grid;place-items:center;color:var(--mint)}.person-info{flex:1;display:grid;gap:3px}.person-info strong{font-size:13px}.person-info small{color:var(--muted);font-size:11px}.person-arrow{color:var(--mint)}.empty-community{border:1px dashed #3c4541;padding:30px;color:var(--muted);font-size:12px}.empty-community span{color:var(--mint)}footer{border-top:1px solid var(--line);padding:26px 7vw;display:flex;align-items:center;justify-content:space-between;color:var(--muted);font-size:11px}footer>a:last-child{color:var(--mint);text-decoration:none}@media(max-width:800px){.landing-nav{padding:0 20px}.landing-nav nav{gap:14px}.landing-nav nav>a:first-child,.landing-nav nav>a:nth-child(2){display:none}.hero{padding:90px 25px 100px;min-height:560px}.hero h1{letter-spacing:-1px}.steps{padding:65px 25px;grid-template-columns:1fr 1fr}.section-heading{grid-column:span 2}.people{padding:60px 25px}.people-grid{grid-template-columns:1fr}footer{padding:24px;gap:15px;flex-wrap:wrap}}
</style>
