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
const isNewTheme = computed(() => props.portfolio?.theme !== 'classic');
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
        copy.value.empty,
);
const copy = computed(() =>
    fa.value
        ? {
              nav: ['درباره', 'مهارت‌ها', 'مسیر', 'پروژه‌ها', 'ارتباط'],
              hello: 'سلام، من',
              eyebrow: 'پروفایل حرفه‌ای',
              intro: 'کارهایی می‌سازم که',
              highlight: 'به‌کار می‌آیند.',
              about: 'دربارهٔ من',
              skills: 'مهارت‌ها',
              journey: 'مسیر من',
              projects: 'پروژه‌های منتخب',
              contact: 'ارتباط',
              repos: 'پروژه‌ها',
              skillCount: 'مهارت‌ها',
              openSource: 'مشارکت متن‌باز',
              empty: 'این بخش هنوز محتوایی ندارد.',
              repo: 'مخزن گیت‌هاب',
              visit: 'مشاهدهٔ پروژه',
              github: 'گیت‌هاب',
              website: 'وب‌سایت',
              email: 'ایمیل',
              language: 'EN',
              made: 'ساخته‌شده در Myfolio',
          }
        : {
              nav: ['About', 'Skills', 'Journey', 'Projects', 'Contact'],
              hello: 'Hello, I’m',
              eyebrow: 'PERSONAL PORTFOLIO',
              intro: 'I build things',
              highlight: 'that work.',
              about: 'About me',
              skills: 'Skills',
              journey: 'My journey',
              projects: 'Selected projects',
              contact: 'Get in touch',
              repos: 'Projects',
              skillCount: 'Skills',
              openSource: 'Open source',
              empty: 'Nothing here yet.',
              repo: 'GitHub repository',
              visit: 'Visit project',
              github: 'GitHub',
              website: 'Website',
              email: 'Email',
              language: 'فا',
              made: 'Made with Myfolio',
          },
);
const groups = computed(() => [
    ...new Set(props.skills.map((skill) => skill.group_name)),
]);
function sendMessage() {
    if (!props.portfolio) return;
    messageForm.post(`/${props.portfolio.slug}/messages`, {
        preserveScroll: true,
        onSuccess: () => messageForm.reset('sender_name', 'sender_email', 'body'),
    });
}
const changeLocale = () => {
    locale.value = fa.value ? 'en' : 'fa';
    document.documentElement.lang = locale.value;
    document.documentElement.dir = fa.value ? 'rtl' : 'ltr';
};
</script>

<template>
    <Head :title="`${name} — ${title}`" />
    <div
        class="portfolio-page"
        :class="{ 'portfolio-page--classic': !isNewTheme }"
        :dir="fa ? 'rtl' : 'ltr'"
    >
        <header class="portfolio-nav">
            <a class="portfolio-logo" href="#home"
                >{{ name.split(' ')[0] }}<span>.</span></a
            >
            <nav>
                <a
                    v-for="(item, index) in copy.nav"
                    :key="item"
                    :href="`#${['about', 'skills', 'journey', 'projects', 'contact'][index]}`"
                    >{{ item }}</a
                >
            </nav>
            <a class="portfolio-join" href="/register">{{ fa ? 'ساخت رزومه' : 'Create your resume' }}</a>
            <button class="portfolio-language" @click="changeLocale">
                {{ copy.language }}
            </button>
        </header>
        <main>
            <section id="home" class="portfolio-hero">
                <div class="hero-copy">
                    <span class="hero-eyebrow"><i></i>{{ copy.eyebrow }}</span>
                    <p class="hero-greeting">
                        {{ copy.hello }} <strong>{{ name }}</strong>
                    </p>
                    <h1>
                        {{ fa ? title : copy.intro }}<br v-if="!fa" /><em
                            v-if="!fa"
                            >{{ copy.highlight }}</em
                        >
                    </h1>
                    <p class="hero-bio">{{ bio }}</p>
                    <div class="hero-actions">
                        <a
                            v-if="portfolio?.github_url"
                            class="action-primary"
                            :href="portfolio.github_url"
                            target="_blank"
                            rel="noreferrer"
                            >{{ copy.github }} <span>↗</span></a
                        ><a href="#projects" class="action-secondary"
                            >{{ copy.projects }} <span>↓</span></a
                        >
                    </div>
                </div>
                <div class="hero-visual">
                    <div class="visual-glow"></div>
                    <div class="portrait-frame">
                        <img
                            v-if="portfolio?.avatar_url"
                            :src="portfolio.avatar_url"
                            :alt="name"
                        />
                        <div v-else class="avatar-fallback">
                            {{ name.slice(0, 1) }}
                        </div>
                        <span class="portrait-index">MF / 01</span>
                    </div>
                    <div class="hero-stats">
                        <article>
                            <strong>{{
                                entries.length.toString().padStart(2, '0')
                            }}</strong
                            ><span>{{ copy.repos }}</span>
                        </article>
                        <article>
                            <strong>{{
                                skills.length.toString().padStart(2, '0')
                            }}</strong
                            ><span>{{ copy.skillCount }}</span>
                        </article>
                        <article>
                            <strong>{{
                                entries
                                    .filter(
                                        (entry) => entry.kind === 'opensource',
                                    )
                                    .length.toString()
                                    .padStart(2, '0')
                            }}</strong
                            ><span>{{ copy.openSource }}</span>
                        </article>
                    </div>
                </div>
                <a class="scroll-label" href="#about"
                    >SCROLL TO EXPLORE <span>↓</span></a
                >
            </section>
            <section id="about" class="portfolio-section about-section">
                <div class="section-label"><span>01</span>{{ copy.about }}</div>
                <div class="section-content">
                    <h2>{{ title }}</h2>
                    <p>{{ bio }}</p>
                    <div class="social-row">
                        <a
                            v-if="portfolio?.github_url"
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
                </div>
            </section>
            <section id="skills" class="portfolio-section skills-section">
                <div class="section-label">
                    <span>02</span>{{ copy.skills }}
                </div>
                <div class="section-content">
                    <div v-if="skills.length" class="skills-groups">
                        <article
                            v-for="group in groups"
                            :key="group"
                            class="skill-group"
                        >
                            <h3>{{ group }}</h3>
                            <div class="skill-pills">
                                <span
                                    v-for="skill in skills.filter(
                                        (item) => item.group_name === group,
                                    )"
                                    :key="skill.id"
                                    >{{ skill.name }}</span
                                >
                            </div>
                        </article>
                    </div>
                    <p v-else class="empty-state">{{ copy.empty }}</p>
                </div>
            </section>
            <section
                v-if="
                    entries.some((item) =>
                        [
                            'work',
                            'learning',
                            'certificate',
                            'opensource',
                        ].includes(item.kind),
                    )
                "
                id="journey"
                class="portfolio-section journey-section"
            >
                <div class="section-label">
                    <span>03</span>{{ copy.journey }}
                </div>
                <div class="section-content">
                    <article
                        v-for="entry in entries.filter((item) =>
                            [
                                'work',
                                'learning',
                                'certificate',
                                'opensource',
                            ].includes(item.kind),
                        )"
                        :key="entry.id"
                        class="journey-row"
                    >
                        <span class="journey-year">{{
                            entry.year || '—'
                        }}</span>
                        <div>
                            <h3>{{ entry.title }}</h3>
                            <p>
                                {{ entry.subtitle
                                }}<span v-if="entry.summary">
                                    · {{ entry.summary }}</span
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
            <section id="projects" class="portfolio-section projects-section">
                <div class="section-label">
                    <span>04</span>{{ copy.projects }}
                </div>
                <div class="section-content">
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
                        class="project-card"
                    >
                        <div class="project-card-top">
                            <span
                                >{{ entry.kind.toUpperCase()
                                }}<template v-if="entry.year">
                                    · {{ entry.year }}</template
                                ></span
                            ><a
                                v-if="entry.repository_url"
                                :href="entry.repository_url"
                                target="_blank"
                                rel="noreferrer"
                                :aria-label="copy.repo"
                                >↗</a
                            >
                        </div>
                        <h3>{{ entry.title }}</h3>
                        <p v-if="entry.subtitle" class="project-subtitle">
                            {{ entry.subtitle }}
                        </p>
                        <p v-if="entry.summary">{{ entry.summary }}</p>
                        <div
                            v-if="entry.technologies?.length"
                            class="project-tags"
                        >
                            <span
                                v-for="tech in entry.technologies"
                                :key="tech"
                                >{{ tech }}</span
                            >
                        </div>
                        <div class="project-links">
                            <a
                                v-if="entry.repository_url"
                                :href="entry.repository_url"
                                target="_blank"
                                rel="noreferrer"
                                >{{ copy.repo }} ↗</a
                            ><a
                                v-if="entry.url"
                                :href="entry.url"
                                target="_blank"
                                rel="noreferrer"
                                >{{ copy.visit }} ↗</a
                            >
                        </div>
                    </article>
                    <p
                        v-if="
                            !entries.some((item) =>
                                [
                                    'project',
                                    'opensource',
                                    'writing',
                                    'achievement',
                                ].includes(item.kind),
                            )
                        "
                        class="empty-state"
                    >
                        {{ copy.empty }}
                    </p>
                </div>
            </section>
            <section id="contact" class="portfolio-contact">
                <div>
                    <span class="hero-eyebrow"><i></i>{{ copy.contact }}</span>
                    <h2>{{ fa ? 'در تماس باشیم.' : 'Let’s connect.' }}</h2>
                </div>
                <a
                    v-if="portfolio?.contact_email"
                    :href="`mailto:${portfolio.contact_email}`"
                    >{{ portfolio.contact_email }} <span>↗</span></a
                ><a
                    v-else-if="portfolio?.github_url"
                    :href="portfolio.github_url"
                    target="_blank"
                    rel="noreferrer"
                    >{{ copy.github }} ↗</a
                ><a
                    v-else-if="portfolio?.website_url"
                    :href="portfolio.website_url"
                    target="_blank"
                    rel="noreferrer"
                    >{{ copy.website }} ↗</a
                >
                <form v-if="portfolio" class="portfolio-message-form" @submit.prevent="sendMessage">
                    <label>{{ fa ? 'نام شما' : 'Your name' }}<input v-model="messageForm.sender_name" required maxlength="120" autocomplete="name" /></label>
                    <label>{{ fa ? 'ایمیل شما' : 'Your email' }}<input v-model="messageForm.sender_email" required type="email" maxlength="255" autocomplete="email" /></label>
                    <label class="message-field-wide">{{ fa ? 'پیام' : 'Message' }}<textarea v-model="messageForm.body" required minlength="10" maxlength="5000" rows="3" /></label>
                    <button class="message-field-wide" :disabled="messageForm.processing">{{ fa ? 'ارسال پیام به صاحب رزومه' : 'Send message to resume owner' }}</button>
                    <p v-if="messageForm.wasSuccessful" class="message-field-wide">{{ fa ? 'پیام شما ارسال شد.' : 'Your message was sent.' }}</p>
                </form>
            </section>
        </main>
        <footer class="portfolio-footer">
            <span>{{ copy.made }}</span><span>{{ name }}</span>
        </footer>
    </div>
</template>

<style>
.portfolio-page {
    --p-bg: #0d0e17;
    --p-panel: #141621;
    --p-text: #f2f1f8;
    --p-muted: #a5a4b5;
    --p-line: #ffffff19;
    --p-purple: #a78bfa;
    --p-teal: #5eead4;
    background:
        radial-gradient(ellipse at 82% 14%, #42336e44, transparent 34%),
        var(--p-bg);
    color: var(--p-text);
    font-family: Inter, Vazirmatn, sans-serif;
    min-height: 100vh;
    overflow: hidden;
}
.portfolio-page[dir='rtl'] {
    font-family: Vazirmatn, Inter, sans-serif;
}
.portfolio-page * {
    box-sizing: border-box;
}
.portfolio-page a {
    color: inherit;
    text-decoration: none;
}
.portfolio-nav {
    height: 82px;
    padding: 0 max(calc((100vw - 1180px)/2), 5vw);
    display: flex;
    align-items: center;
    justify-content: space-between;
    border-bottom: 1px solid var(--p-line);
}
.portfolio-logo {
    font-size: 24px;
    font-weight: 800;
    letter-spacing: -0.08em;
}
.portfolio-logo span {
    color: var(--p-teal);
}
.portfolio-nav nav {
    display: flex;
    gap: 34px;
}
.portfolio-nav nav a,
.portfolio-language {
    font-size: 12px;
    color: var(--p-muted);
    transition: color 0.2s;
}
.portfolio-nav nav a:hover,
.portfolio-language:hover {
    color: var(--p-teal);
}
.portfolio-language {
    border: 1px solid var(--p-line);
    border-radius: 8px;
    background: transparent;
    padding: 9px 13px;
    cursor: pointer;
}
.portfolio-hero {
    min-height: 660px;
    max-width: 1180px;
    margin: auto;
    padding: 100px 0 84px;
    display: grid;
    grid-template-columns: 1.04fr 0.96fr;
    align-items: center;
    gap: 40px;
    position: relative;
}
.hero-eyebrow {
    display: flex;
    align-items: center;
    gap: 10px;
    color: var(--p-teal);
    font-size: 11px;
    letter-spacing: 0.13em;
    text-transform: uppercase;
}
.hero-eyebrow i {
    width: 7px;
    height: 7px;
    background: var(--p-teal);
    border-radius: 50%;
    box-shadow: 0 0 16px var(--p-teal);
}
.hero-greeting {
    font-size: 17px;
    color: var(--p-muted);
    margin: 29px 0 14px;
}
.hero-greeting strong {
    color: var(--p-text);
}
.portfolio-hero h1 {
    font-size: clamp(43px, 6vw, 76px);
    line-height: 1.18;
    letter-spacing: -0.045em;
    margin: 0;
    font-weight: 650;
}
.portfolio-hero h1 em {
    font-style: normal;
    background: linear-gradient(90deg, var(--p-purple), var(--p-teal));
    color: transparent;
    background-clip: text;
}
.hero-bio {
    font-size: 15px;
    line-height: 2;
    color: var(--p-muted);
    max-width: 530px;
    margin: 25px 0 31px;
}
.hero-actions {
    display: flex;
    gap: 13px;
}
.action-primary,
.action-secondary {
    border: 1px solid var(--p-line);
    padding: 13px 18px;
    border-radius: 8px;
    font-size: 12px;
    display: flex;
    gap: 20px;
    align-items: center;
}
.action-primary {
    background: linear-gradient(110deg, #8b5cf6, #10b9a2);
    color: white !important;
    border: 0;
}
.action-secondary span {
    color: var(--p-teal);
}
.hero-visual {
    position: relative;
    min-height: 420px;
    display: flex;
    align-items: center;
    justify-content: center;
}
.visual-glow {
    position: absolute;
    width: 380px;
    height: 380px;
    border-radius: 50%;
    background: radial-gradient(circle, #8b5cf633, transparent 68%);
    filter: blur(8px);
}
.portrait-frame {
    position: relative;
    width: 275px;
    height: 330px;
    border: 1px solid #a78bfa88;
    border-radius: 19px;
    padding: 10px;
    background: linear-gradient(145deg, #28233d, #12131e 55%);
    transform: rotate(3deg);
    box-shadow:
        0 28px 80px #0008,
        0 0 35px #8b5cf622;
}
.portrait-frame:before {
    content: '';
    position: absolute;
    inset: 20px;
    border: 1px solid #ffffff20;
    border-radius: 11px;
    pointer-events: none;
    z-index: 1;
}
.portrait-frame img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    border-radius: 11px;
    filter: saturate(0.75);
}
.avatar-fallback {
    height: 100%;
    display: grid;
    place-items: center;
    background: linear-gradient(145deg, #2c2550, #173d43);
    font-size: 120px;
    color: #c4b5fd;
}
.portrait-index {
    position: absolute;
    bottom: 25px;
    left: 25px;
    padding: 7px 10px;
    background: #0d0e17c9;
    border: 1px solid #ffffff24;
    border-radius: 5px;
    font: 10px monospace;
    letter-spacing: 0.1em;
}
.hero-stats {
    position: absolute;
    right: 0;
    bottom: 12px;
    display: flex;
    gap: 10px;
}
.hero-stats article {
    width: 116px;
    padding: 14px 13px;
    background: #171824dd;
    border: 1px solid var(--p-line);
    border-radius: 9px;
    backdrop-filter: blur(12px);
    display: grid;
    gap: 7px;
}
.hero-stats strong {
    font-size: 22px;
    color: var(--p-teal);
}
.hero-stats span {
    font-size: 9px;
    color: var(--p-muted);
}
.scroll-label {
    position: absolute;
    bottom: 29px;
    left: 0;
    font-size: 9px;
    letter-spacing: 0.13em;
    color: var(--p-muted);
}
.scroll-label span {
    color: var(--p-teal);
    margin-inline-start: 9px;
}
.portfolio-section {
    max-width: 1180px;
    margin: auto;
    padding: 75px 0;
    border-top: 1px solid var(--p-line);
    display: grid;
    grid-template-columns: 250px 1fr;
    gap: 50px;
}
.section-label {
    color: var(--p-muted);
    font-size: 13px;
}
.section-label span {
    color: var(--p-purple);
    font: 11px monospace;
    margin-inline-end: 15px;
}
.section-content h2 {
    font-size: 30px;
    margin: 0 0 19px;
}
.section-content > p {
    max-width: 720px;
    color: var(--p-muted);
    line-height: 2;
    font-size: 15px;
}
.social-row {
    display: flex;
    gap: 22px;
    margin-top: 24px;
}
.social-row a,
.project-links a {
    font-size: 11px;
    color: var(--p-teal);
}
.skills-groups {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 22px;
}
.skill-group {
    padding: 21px;
    border: 1px solid var(--p-line);
    background: #ffffff05;
    border-radius: 11px;
}
.skill-group h3 {
    margin: 0 0 17px;
    font-size: 13px;
    color: var(--p-muted);
}
.skill-pills,
.project-tags {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
}
.skill-pills span,
.project-tags span {
    padding: 8px 11px;
    border: 1px solid #a78bfa44;
    border-radius: 20px;
    font-size: 10px;
    color: #d4cbfa;
    background: #a78bfa0b;
}
.journey-row {
    display: grid;
    grid-template-columns: 70px 1fr 30px;
    gap: 17px;
    padding: 20px 0;
    border-bottom: 1px solid var(--p-line);
    align-items: start;
}
.journey-year {
    color: var(--p-teal);
    font: 12px monospace;
}
.journey-row h3 {
    font-size: 16px;
    margin: 0 0 6px;
}
.journey-row p {
    font-size: 12px;
    color: var(--p-muted);
    margin: 0;
    line-height: 1.8;
}
.journey-row > a {
    color: var(--p-purple);
}
.projects-section .section-content {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 15px;
}
.project-card {
    padding: 23px;
    border: 1px solid var(--p-line);
    border-radius: 12px;
    background: linear-gradient(145deg, #ffffff08, #ffffff02);
    transition:
        transform 0.2s,
        border 0.2s;
}
.project-card:hover {
    transform: translateY(-3px);
    border-color: #a78bfa77;
}
.project-card-top {
    display: flex;
    align-items: center;
    justify-content: space-between;
    color: var(--p-teal);
    font: 10px monospace;
    letter-spacing: 0.08em;
}
.project-card-top a {
    font-size: 18px;
}
.project-card h3 {
    font-size: 20px;
    margin: 23px 0 8px;
}
.project-card p {
    color: var(--p-muted);
    font-size: 12px;
    line-height: 1.9;
}
.project-card .project-subtitle {
    color: #d0c8e8;
}
.project-tags {
    margin-top: 17px;
}
.project-tags span {
    font-size: 9px;
    padding: 6px 9px;
    border-color: #5eead433;
    color: #b5eee4;
}
.project-links {
    display: flex;
    gap: 18px;
    margin-top: 19px;
}
.empty-state,
.contact-placeholder {
    color: var(--p-muted);
    font-size: 13px;
}
.portfolio-contact {
    max-width: 1180px;
    margin: 30px auto 0;
    padding: 62px 0;
    border-top: 1px solid var(--p-line);
    border-bottom: 1px solid var(--p-line);
    display: flex;
    align-items: center;
    justify-content: space-between;
}
.portfolio-contact h2 {
    font-size: 42px;
    margin: 16px 0 0;
}
.portfolio-contact > a {
    font-size: 16px;
    color: var(--p-teal);
}
.portfolio-contact > a span {
    color: var(--p-purple);
    margin-inline-start: 8px;
}
.portfolio-message-form { width:min(390px,46%); display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:10px; }
.portfolio-message-form label { display:grid; gap:5px; color:var(--p-muted); font-size:10px; }
.portfolio-message-form input,.portfolio-message-form textarea { width:100%; padding:9px; border:1px solid var(--p-line); background:var(--p-panel); color:var(--p-text); font:inherit; }
.portfolio-message-form textarea { resize:vertical; }
.portfolio-message-form .message-field-wide { grid-column:1/-1; }
.portfolio-message-form button { min-height:36px; border:0; background:linear-gradient(100deg,var(--p-purple),var(--p-teal)); color:white; cursor:pointer; }
.portfolio-message-form p { margin:0; color:var(--p-teal); font-size:10px; }
.portfolio-footer {
    max-width: 1180px;
    margin: auto;
    display: flex;
    justify-content: space-between;
    padding: 27px 0;
    color: var(--p-muted);
    font-size: 10px;
}
.portfolio-page--classic {
    --p-bg: #f5f6f8;
    --p-panel: white;
    --p-text: #20242c;
    --p-muted: #626975;
    --p-line: #20242c20;
    --p-purple: #5473bf;
    --p-teal: #398f78;
    background:
        radial-gradient(ellipse at 82% 14%, #398f7818, transparent 36%),
        var(--p-bg);
}
.portfolio-page--classic .portrait-frame,
.portfolio-page--classic .hero-stats article,
.portfolio-page--classic .skill-group,
.portfolio-page--classic .project-card {
    background: #ffffffd9;
    box-shadow: 0 18px 40px #20242c10;
}
.portfolio-page--classic .portrait-frame {
    border-color: #398f7880;
}
.portfolio-page--classic .project-card {
    background: #fff;
}
@media (max-width: 1250px) {
    .portfolio-hero,
    .portfolio-section,
    .portfolio-contact,
    .portfolio-footer {
        margin-inline: 5vw;
    }
    .hero-stats {
        right: -10px;
    }
}
@media (max-width: 760px) {
    .portfolio-nav {
        height: 68px;
        padding-inline: 20px;
    }
    .portfolio-nav nav {
        gap: 12px;
    }
    .portfolio-nav nav a {
        font-size: 9px;
    }
    .portfolio-hero {
        min-height: auto;
        padding: 70px 0 85px;
        display: flex;
        flex-direction: column;
        align-items: stretch;
        gap: 20px;
    }
    .portfolio-hero h1 {
        font-size: 48px;
    }
    .hero-greeting {
        font-size: 14px;
    }
    .hero-bio {
        font-size: 13px;
    }
    .hero-visual {
        min-height: 370px;
    }
    .portrait-frame {
        width: 235px;
        height: 290px;
    }
    .hero-stats {
        right: 0;
        bottom: 0;
    }
    .hero-stats article {
        width: auto;
        min-width: 82px;
        padding: 10px;
    }
    .hero-stats strong {
        font-size: 18px;
    }
    .hero-stats span {
        font-size: 8px;
    }
    .scroll-label {
        bottom: 26px;
    }
    .portfolio-section {
        padding: 49px 0;
        grid-template-columns: 1fr;
        gap: 24px;
    }
    .section-content h2 {
        font-size: 25px;
    }
    .skills-groups,
    .projects-section .section-content {
        grid-template-columns: 1fr;
    }
    .portfolio-contact {
        padding: 45px 0;
        display: grid;
        gap: 24px;
    }
    .portfolio-contact h2 {
        font-size: 34px;
    }
    .portfolio-contact > a {
        font-size: 13px;
    }
    .portfolio-message-form { width:100%; grid-column:1/-1; }
    .portfolio-footer {
        font-size: 9px;
    }
    .portfolio-nav nav a:nth-child(2),
    .portfolio-nav nav a:nth-child(3) {
        display: none;
    }
}
@media (prefers-reduced-motion: reduce) {
    .portfolio-page * {
        scroll-behavior: auto !important;
        transition-duration: 0.01ms !important;
    }
}
</style>
