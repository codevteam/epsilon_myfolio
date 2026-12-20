<script setup lang="ts">
import { Head, useForm } from '@inertiajs/vue3';
import { computed, ref } from 'vue';

type Entry = {
    id: number;
    kind: string;
    title: string;
    subtitle: string | null;
    summary: string | null;
    year: number | null;
    url: string | null;
    repository_url: string | null;
    technologies: string[] | null;
};
type Skill = { id: number; name: string; group_name: string };
type Portfolio = {
    slug: string;
    name: string;
    title: string;
    title_fa: string | null;
    title_en: string | null;
    bio: string | null;
    bio_en: string | null;
    contact_email: string | null;
    avatar_url: string | null;
    github_url: string | null;
    website_url: string | null;
    theme: 'classic' | 'myfolio';
};
const props = defineProps<{
    portfolio: Portfolio | null;
    entries: Entry[];
    skills: Skill[];
}>();
const messageForm = useForm({ sender_name: '', sender_email: '', body: '', website: '' });
const locale = ref<'fa' | 'en'>(
    document.documentElement.lang === 'en' ? 'en' : 'fa',
);
const fa = computed(() => locale.value === 'fa');
const name = computed(
    () => props.portfolio?.name || (fa.value ? 'رزومهٔ شما' : 'Your portfolio'),
);
const title = computed(
    () =>
        (fa.value ? props.portfolio?.title_fa : props.portfolio?.title_en) ||
        props.portfolio?.title ||
        (fa.value ? 'پروفایل حرفه‌ای' : 'Professional profile'),
);
const bio = computed(
    () =>
        (fa.value ? props.portfolio?.bio : props.portfolio?.bio_en) ||
        props.portfolio?.bio ||
        (fa.value
            ? 'معرفی حرفه‌ای خود را در پنل مدیریت تکمیل کنید.'
            : 'Add your professional introduction in the CMS.'),
);
const copy = computed(() =>
    fa.value
        ? {
              about: 'درباره',
              skills: 'مهارت‌ها',
              journey: 'مسیر حرفه‌ای',
              projects: 'پروژه‌ها',
              contact: 'ارتباط',
              github: 'گیت‌هاب',
              website: 'وب‌سایت',
              language: 'EN',
          }
        : {
              about: 'About',
              skills: 'Skills',
              journey: 'Journey',
              projects: 'Projects',
              contact: 'Contact',
              github: 'GitHub',
              website: 'Website',
              language: 'فا',
          },
);
const changeLocale = () => {
    locale.value = fa.value ? 'en' : 'fa';
    document.documentElement.lang = locale.value;
    document.documentElement.dir = fa.value ? 'rtl' : 'ltr';
};
function sendMessage() {
    if (!props.portfolio) return;
    messageForm.post(`/${props.portfolio.slug}/messages`, {
        preserveScroll: true,
        onSuccess: () => messageForm.reset('sender_name', 'sender_email', 'body'),
    });
}
</script>

<template>
    <Head :title="`${name} — ${title}`" />
    <div class="classic-portfolio" :dir="fa ? 'rtl' : 'ltr'">
        <header class="classic-topbar">
            <a href="#home" class="classic-brand"
                ><span>m<span>.</span></span
                >{{ name }}</a
            >
            <nav aria-label="Portfolio navigation">
                <a href="#about">{{ copy.about }}</a
                ><a href="#skills">{{ copy.skills }}</a
                ><a href="#journey">{{ copy.journey }}</a
                ><a href="#projects">{{ copy.projects }}</a
                ><a href="#contact">{{ copy.contact }}</a>
            </nav>
            <a class="classic-join" href="/register">{{ fa ? 'ساخت رزومه' : 'Create your resume' }}</a>
            <button @click="changeLocale">{{ copy.language }}</button>
        </header>
        <main>
            <section id="home" class="classic-hero">
                <div class="classic-portrait">
                    <img
                        v-if="portfolio?.avatar_url"
                        :src="portfolio.avatar_url"
                        :alt="name"
                    /><span v-else>{{ name.slice(0, 1) }}</span>
                    <div class="classic-card-caption">
                        <small>ABOUTMY / 01</small><strong>{{ name }}</strong
                        ><span>{{ title }}</span>
                    </div>
                </div>
                <div class="classic-intro">
                    <span class="classic-eyebrow"
                        ><i></i
                        >{{
                            fa ? 'نمای تحریریه‌ای' : 'EDITORIAL PORTFOLIO'
                        }}</span
                    >
                    <p>
                        {{ fa ? 'سلام، من' : 'Hello, I’m' }}
                        <strong>{{ name }}</strong>
                    </p>
                    <h1>{{ title }}</h1>
                    <p class="classic-bio">{{ bio }}</p>
                    <div class="classic-actions">
                        <a
                            v-if="portfolio?.github_url"
                            :href="portfolio.github_url"
                            target="_blank"
                            rel="noreferrer"
                            >{{ copy.github }} <span>↗</span></a
                        ><a href="#projects"
                            >{{ copy.projects }} <span>↓</span></a
                        >
                    </div>
                    <div class="classic-stats">
                        <span
                            ><strong>{{
                                entries.length.toString().padStart(2, '0')
                            }}</strong
                            >{{ copy.projects }}</span
                        ><span
                            ><strong>{{
                                skills.length.toString().padStart(2, '0')
                            }}</strong
                            >{{ copy.skills }}</span
                        >
                    </div>
                </div>
            </section>
            <section id="about" class="classic-section">
                <p class="classic-index">01 / {{ copy.about }}</p>
                <div>
                    <h2>{{ title }}</h2>
                    <p>{{ bio }}</p>
                    <div class="classic-links">
                        <a
                            v-if="portfolio?.website_url"
                            :href="portfolio.website_url"
                            target="_blank"
                            rel="noreferrer"
                            >{{ copy.website }} ↗</a
                        ><a
                            v-if="portfolio?.github_url"
                            :href="portfolio.github_url"
                            target="_blank"
                            rel="noreferrer"
                            >{{ copy.github }} ↗</a
                        >
                    </div>
                </div>
            </section>
            <section v-if="skills.length" id="skills" class="classic-section">
                <p class="classic-index">02 / {{ copy.skills }}</p>
                <div class="classic-skills">
                    <article
                        v-for="group in [
                            ...new Set(skills.map((skill) => skill.group_name)),
                        ]"
                        :key="group"
                    >
                        <h3>{{ group }}</h3>
                        <span
                            v-for="skill in skills.filter(
                                (item) => item.group_name === group,
                            )"
                            :key="skill.id"
                            >{{ skill.name }}</span
                        >
                    </article>
                </div>
            </section>
            <section
                v-if="
                    entries.some((entry) =>
                        [
                            'work',
                            'opensource',
                            'learning',
                            'certificate',
                        ].includes(entry.kind),
                    )
                "
                id="journey"
                class="classic-section"
            >
                <p class="classic-index">03 / {{ copy.journey }}</p>
                <div class="classic-list">
                    <article
                        v-for="entry in entries.filter((item) =>
                            [
                                'work',
                                'opensource',
                                'learning',
                                'certificate',
                            ].includes(item.kind),
                        )"
                        :key="entry.id"
                    >
                        <time>{{ entry.year || '—' }}</time>
                        <div>
                            <h3>{{ entry.title }}</h3>
                            <p>
                                {{ entry.subtitle
                                }}<template v-if="entry.summary">
                                    · {{ entry.summary }}</template
                                >
                            </p>
                        </div>
                        <a
                            v-if="entry.repository_url || entry.url"
                            :href="
                                entry.repository_url || entry.url || undefined
                            "
                            target="_blank"
                            rel="noreferrer"
                            >↗</a
                        >
                    </article>
                </div>
            </section>
            <section
                v-if="
                    entries.some((entry) =>
                        [
                            'project',
                            'opensource',
                            'writing',
                            'achievement',
                        ].includes(entry.kind),
                    )
                "
                id="projects"
                class="classic-section"
            >
                <p class="classic-index">04 / {{ copy.projects }}</p>
                <div class="classic-projects">
                    <article
                        v-for="entry in entries.filter((item) =>
                            [
                                'project',
                                'opensource',
                                'writing',
                                'achievement',
                            ].includes(item.kind),
                        )"
                        :key="entry.id"
                    >
                        <span
                            >{{ entry.kind.toUpperCase()
                            }}<template v-if="entry.year">
                                · {{ entry.year }}</template
                            ></span
                        >
                        <h3>{{ entry.title }}</h3>
                        <p v-if="entry.subtitle">{{ entry.subtitle }}</p>
                        <p v-if="entry.summary">{{ entry.summary }}</p>
                        <div class="classic-tags">
                            <span
                                v-for="tech in entry.technologies || []"
                                :key="tech"
                                >{{ tech }}</span
                            >
                        </div>
                        <a
                            v-if="entry.repository_url"
                            :href="entry.repository_url"
                            target="_blank"
                            rel="noreferrer"
                            >{{ copy.github }} ↗</a
                        >
                    </article>
                </div>
            </section>
            <section id="contact" class="classic-contact">
                <div>
                    <p class="classic-index">05 / {{ copy.contact }}</p>
                    <h2>{{ fa ? 'در تماس باشیم.' : 'Let’s connect.' }}</h2>
                </div>
                <div>
                    <a
                        v-if="portfolio?.contact_email"
                        :href="`mailto:${portfolio.contact_email}`"
                        >{{ portfolio.contact_email }} ↗</a
                    ><a
                        v-else-if="portfolio?.github_url"
                        :href="portfolio.github_url"
                        target="_blank"
                        rel="noreferrer"
                        >{{ copy.github }} ↗</a
                    ><a
                        v-if="portfolio?.website_url"
                        :href="portfolio.website_url"
                        target="_blank"
                        rel="noreferrer"
                        >{{ copy.website }} ↗</a
                    >
                </div>
                <form v-if="portfolio" class="classic-message-form" @submit.prevent="sendMessage">
                    <label>{{ fa ? 'نام شما' : 'Your name' }}<input v-model="messageForm.sender_name" required maxlength="120" autocomplete="name" /></label>
                    <label>{{ fa ? 'ایمیل شما' : 'Your email' }}<input v-model="messageForm.sender_email" required type="email" maxlength="255" autocomplete="email" /></label>
                    <label class="message-field-wide">{{ fa ? 'پیام' : 'Message' }}<textarea v-model="messageForm.body" required minlength="10" maxlength="5000" rows="3" /></label>
                    <button class="message-field-wide" :disabled="messageForm.processing">{{ fa ? 'ارسال پیام به صاحب رزومه' : 'Send message to resume owner' }}</button>
                    <p v-if="messageForm.wasSuccessful" class="message-field-wide">{{ fa ? 'پیام شما ارسال شد.' : 'Your message was sent.' }}</p>
                </form>
            </section>
        </main>
        <footer class="classic-footer">
            <span>ABOUTMY</span><span>{{ name }}</span>
        </footer>
    </div>
</template>

<style>
.classic-portfolio {
    --c-bg: #f5f6f8;
    --c-surface: #fff;
    --c-text: #20242c;
    --c-muted: #626975;
    --c-line: #e0e4e9;
    --c-accent: #398f78;
    min-height: 100vh;
    background: var(--c-bg);
    color: var(--c-text);
    font-family: Inter, Vazirmatn, sans-serif;
}
.classic-portfolio[dir='rtl'] {
    font-family: Vazirmatn, Inter, sans-serif;
}
.classic-portfolio * {
    box-sizing: border-box;
}
.classic-portfolio a {
    color: inherit;
    text-decoration: none;
}
.classic-topbar {
    height: 76px;
    padding: 0 max(calc((100vw - 1180px)/2), 5vw);
    display: flex;
    align-items: center;
    justify-content: space-between;
    border-bottom: 1px solid var(--c-line);
    background: #ffffffcc;
}
.classic-brand {
    display: flex;
    align-items: center;
    gap: 11px;
    font-size: 12px;
    font-weight: 650;
}
.classic-brand > span {
    font-size: 28px;
    letter-spacing: -0.12em;
}
.classic-brand > span span {
    color: var(--c-accent);
}
.classic-topbar nav {
    display: flex;
    gap: 25px;
}
.classic-topbar nav a,
.classic-topbar button {
    font-size: 10px;
    color: var(--c-muted);
}
.classic-topbar button {
    padding: 9px 12px;
    border: 1px solid var(--c-line);
    background: none;
    cursor: pointer;
}
.classic-hero {
    max-width: 1180px;
    min-height: 680px;
    margin: auto;
    padding: 75px 0;
    display: grid;
    grid-template-columns: 0.85fr 1.15fr;
    align-items: center;
    gap: 90px;
}
.classic-portrait {
    height: 470px;
    position: relative;
    padding: 14px;
    background: linear-gradient(145deg, #dfe7e5, #edf0f3);
    border: 1px solid #d3ded9;
    box-shadow: 0 36px 80px #20242c16;
    transform: rotate(-2deg);
}
.classic-portrait img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    filter: saturate(0.82);
}
.classic-portrait > span {
    display: grid;
    place-items: center;
    height: 100%;
    background: #e8efed;
    color: var(--c-accent);
    font-size: 110px;
}
.classic-card-caption {
    position: absolute;
    inset-inline: 25px;
    bottom: 25px;
    padding: 13px 15px;
    display: grid;
    gap: 5px;
    background: #ffffffec;
    border: 1px solid #fff;
}
.classic-card-caption small {
    font-size: 8px;
    letter-spacing: 0.14em;
    color: var(--c-accent);
}
.classic-card-caption strong {
    font-size: 14px;
}
.classic-card-caption > span {
    font-size: 9px;
    color: var(--c-muted);
}
.classic-intro {
    max-width: 630px;
}
.classic-eyebrow {
    display: flex;
    align-items: center;
    gap: 9px;
    color: var(--c-accent);
    font-size: 9px;
    letter-spacing: 0.16em;
}
.classic-eyebrow i {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: var(--c-accent);
}
.classic-intro > p:first-of-type {
    margin: 38px 0 15px;
    color: var(--c-muted);
    font-size: 13px;
}
.classic-intro > p:first-of-type strong {
    color: var(--c-text);
}
.classic-intro h1 {
    font-size: clamp(38px, 5vw, 67px);
    line-height: 1.2;
    letter-spacing: -0.04em;
    font-weight: 500;
    margin: 0;
}
.classic-portfolio[dir='rtl'] .classic-intro h1 {
    letter-spacing: 0;
    line-height: 1.45;
}
.classic-bio {
    margin: 23px 0 28px;
    color: var(--c-muted);
    font-size: 13px;
    line-height: 2;
    max-width: 520px;
}
.classic-actions {
    display: flex;
    gap: 12px;
}
.classic-actions a {
    padding: 12px 15px;
    border: 1px solid var(--c-line);
    font-size: 10px;
}
.classic-actions a:first-child {
    background: var(--c-accent);
    border-color: var(--c-accent);
    color: #fff;
}
.classic-actions span {
    margin-inline-start: 12px;
    color: var(--c-accent);
}
.classic-actions a:first-child span {
    color: #fff;
}
.classic-stats {
    display: flex;
    gap: 28px;
    margin-top: 45px;
    padding-top: 20px;
    border-top: 1px solid var(--c-line);
}
.classic-stats span {
    display: grid;
    gap: 4px;
    color: var(--c-muted);
    font-size: 9px;
}
.classic-stats strong {
    font-size: 19px;
    color: var(--c-text);
    font-weight: 500;
}
.classic-section {
    max-width: 1180px;
    margin: auto;
    padding: 54px 0;
    border-top: 1px solid var(--c-line);
    display: grid;
    grid-template-columns: 230px 1fr;
    gap: 55px;
}
.classic-index {
    margin: 3px 0;
    color: var(--c-accent);
    font-size: 9px;
    letter-spacing: 0.12em;
}
.classic-section > div > h2 {
    font-size: 24px;
    font-weight: 500;
    margin: 0 0 13px;
}
.classic-section > div > p {
    max-width: 700px;
    color: var(--c-muted);
    font-size: 12px;
    line-height: 2;
}
.classic-links {
    display: flex;
    gap: 19px;
    margin-top: 18px;
}
.classic-links a,
.classic-projects article > a {
    font-size: 10px;
    color: var(--c-accent);
}
.classic-skills {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 13px;
}
.classic-skills article {
    padding: 18px;
    background: var(--c-surface);
    border: 1px solid var(--c-line);
}
.classic-skills h3 {
    margin: 0 0 13px;
    font-size: 10px;
    color: var(--c-muted);
}
.classic-skills article > span,
.classic-tags span {
    display: inline-block;
    margin: 0 5px 5px 0;
    padding: 6px 9px;
    border: 1px solid var(--c-line);
    font-size: 9px;
}
.classic-list article {
    display: grid;
    grid-template-columns: 60px 1fr 25px;
    gap: 15px;
    align-items: start;
    padding: 17px 0;
    border-bottom: 1px solid var(--c-line);
}
.classic-list time {
    font: 11px monospace;
    color: var(--c-accent);
}
.classic-list h3,
.classic-projects h3 {
    margin: 0 0 6px;
    font-size: 13px;
    font-weight: 600;
}
.classic-list p,
.classic-projects p {
    margin: 0;
    color: var(--c-muted);
    font-size: 10px;
    line-height: 1.8;
}
.classic-list article > a {
    color: var(--c-accent);
}
.classic-projects {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 13px;
}
.classic-projects article {
    padding: 19px;
    background: var(--c-surface);
    border: 1px solid var(--c-line);
}
.classic-projects article > span {
    display: block;
    color: var(--c-accent);
    font-size: 8px;
    letter-spacing: 0.1em;
    margin-bottom: 16px;
}
.classic-projects h3 {
    font-size: 15px;
}
.classic-projects article p + p {
    margin-top: 7px;
}
.classic-tags {
    margin: 14px 0;
}
.classic-contact {
    max-width: 1180px;
    margin: 40px auto 0;
    padding: 40px 0;
    border-top: 1px solid var(--c-line);
    border-bottom: 1px solid var(--c-line);
    display: flex;
    align-items: center;
    justify-content: space-between;
}
.classic-contact h2 {
    margin: 9px 0;
    font-size: 34px;
    font-weight: 500;
}
.classic-contact > div:last-child {
    display: flex;
    gap: 18px;
}
.classic-contact a {
    color: var(--c-accent);
    font-size: 12px;
}
.classic-message-form { width:min(390px,46%); display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:10px; }
.classic-message-form label { display:grid; gap:5px; color:var(--c-muted); font-size:10px; }
.classic-message-form input,.classic-message-form textarea { width:100%; padding:9px; border:1px solid var(--c-line); background:var(--c-bg); color:var(--c-text); font:inherit; }
.classic-message-form textarea { resize:vertical; }
.classic-message-form .message-field-wide { grid-column:1/-1; }
.classic-message-form button { min-height:36px; border:0; background:var(--c-accent); color:white; cursor:pointer; }
.classic-message-form p { margin:0; color:var(--c-accent); font-size:10px; }
.classic-footer {
    max-width: 1180px;
    margin: auto;
    display: flex;
    justify-content: space-between;
    padding: 20px 0;
    color: var(--c-muted);
    font-size: 8px;
    letter-spacing: 0.1em;
}
@media (max-width: 1250px) {
    .classic-hero,
    .classic-section,
    .classic-contact,
    .classic-footer {
        margin-inline: 5vw;
    }
    .classic-hero {
        gap: 55px;
    }
}
@media (max-width: 760px) {
    .classic-topbar {
        height: 64px;
        padding-inline: 20px;
    }
    .classic-topbar nav {
        gap: 11px;
    }
    .classic-topbar nav a {
        font-size: 8px;
    }
    .classic-topbar nav a:nth-child(2),
    .classic-topbar nav a:nth-child(3) {
        display: none;
    }
    .classic-brand {
        font-size: 10px;
    }
    .classic-hero {
        min-height: auto;
        padding: 58px 0 75px;
        grid-template-columns: 1fr;
        gap: 38px;
    }
    .classic-intro {
        order: 1;
    }
    .classic-portrait {
        order: 2;
        width: min(100%, 360px);
        height: 390px;
        margin: auto;
    }
    .classic-intro h1 {
        font-size: 43px;
    }
    .classic-bio {
        font-size: 12px;
    }
    .classic-stats {
        margin-top: 27px;
    }
    .classic-section {
        padding: 39px 0;
        grid-template-columns: 1fr;
        gap: 21px;
    }
    .classic-skills,
    .classic-projects {
        grid-template-columns: 1fr;
    }
    .classic-contact {
        margin-top: 20px;
        align-items: flex-start;
        gap: 15px;
        flex-direction: column;
    }
    .classic-contact h2 {
        font-size: 28px;
    }
    .classic-contact > div:last-child {
        flex-wrap: wrap;
    }
    .classic-message-form { width:100%; }
    .classic-footer {
        font-size: 7px;
    }
}
</style>
