<script setup lang="ts">
import { Head } from '@inertiajs/vue3';
import { computed, onMounted, onUnmounted, ref } from 'vue';

type Locale = 'fa' | 'en';
type EntryKind = 'work' | 'project' | 'writing' | 'learning';

const locale = ref<Locale>('fa');
const theme = ref<'dark' | 'light'>('dark');
const contactOpen = ref(false);
const menuOpen = ref(false);
const activeSection = ref('home');
const selectedFilter = ref('all');
const submitted = ref(false);
const formError = ref(false);
const contactType = ref('project');
const isFa = computed(() => locale.value === 'fa');

const copy = computed(() => isFa.value ? {
    nav: ['درباره', 'مسیر حرفه‌ای', 'پروژه‌ها', 'ارتباط'],
    availability: 'برای همکاری‌های منتخب باز هستم',
    eyebrow: 'طراحی و مهندسی محصول دیجیتال',
    intro: 'تجربه‌های دیجیتال',
    intro2: 'با معنا می‌سازم.',
    lead: 'من نام شما هستم؛ طراح محصول و توسعه‌دهنده‌ای که ایده‌های پیچیده را به تجربه‌هایی روشن، خوش‌ساخت و انسانی تبدیل می‌کند.',
    work: 'شروع همکاری', projects: 'دیدن پروژه‌ها', scroll: 'برای ادامه اسکرول کنید',
    cardTitle: 'هویت دیجیتال', cardCaption: 'طراحی با دقت. ساخت با هدف.',
    aboutLabel: '01 / درباره من', aboutTitle: 'وضوح، در هر لایه.',
    aboutText: 'از نخستین طرح تا آخرین جزئیات پیاده‌سازی، روی ساخت محصولاتی کار می‌کنم که هم زیبا هستند و هم مسئله‌ای واقعی را حل می‌کنند. بهترین نتیجه از همراهی نزدیک طراحی و فناوری به دست می‌آید.',
    principles: ['طراحی محصول', 'توسعه فرانت‌اند', 'تعامل و حرکت'],
    expertise: 'چیزهایی که خوب انجام می‌دهم', skills: 'ابزارهای روزمره',
    pathLabel: '02 / مسیر حرفه‌ای', pathTitle: 'کارهایی که مرا ساخته‌اند.', pathText: 'چند ایستگاه از مسیر یادگیری، ساختن و همکاری.',
    filters: ['همه', 'تجربه', 'پروژه', 'یادداشت'],
    projectLabel: '03 / پروژه‌های منتخب', projectTitle: 'ساخته‌شده برای اثرگذاری.', projectText: 'هر پروژه فرصتی است برای پرسیدن سؤال بهتر و ساختن پاسخ دقیق‌تر.',
    viewProject: 'مشاهده مطالعه موردی',
    nowLabel: '04 / اکنون', nowTitle: 'در حال حاضر روی چه چیزی کار می‌کنم؟', nowText: 'در حال کاوش در پیوند طراحی رابط، ابزارهای خلاقانه و سیستم‌های هوشمند هستم؛ همیشه مشتاق مسئله‌ای هستم که ارزش حل‌کردن داشته باشد.', nowTag: 'پذیرای فرصت‌های تازه',
    contactLabel: '05 / تماس', contactTitle: 'چیزی خوب بسازیم؟', contactText: 'اگر مسئله‌ای دارید که به نگاه طراحی و اجرای دقیق نیاز دارد، خوشحال می‌شوم درباره‌اش بشنوم.', email: 'سلام کنید', footer: 'با فکر ساخته شد؛ با دقت پرداخت شد.',
    help: 'به کمکت نیاز دارم', themeLabel: 'تغییر پوسته', language: 'EN', resume: 'رزومه',
    formTitle: 'از پروژه‌تان بگویید.', formText: 'چند خط درباره چیزی که در ذهن دارید بنویسید.', typeLabel: 'موضوع پیام', name: 'نام', emailLabel: 'ایمیل', message: 'درباره پروژه یا فرصت همکاری بنویسید…', send: 'ارسال پیام', close: 'بستن', success: 'پیامتان آماده شد؛ به‌زودی با شما در تماس خواهم بود.', required: 'لطفاً نام، ایمیل معتبر و پیام خود را وارد کنید.',
    contactTypes: [['project', 'پیشنهاد پروژه'], ['job', 'فرصت شغلی'], ['consulting', 'مشاوره'], ['other', 'پیام عمومی']],
    skillNames: ['طراحی تجربه کاربری', 'سیستم‌های طراحی', 'نمونه‌سازی', 'Vue & React', 'TypeScript', 'CSS و حرکت'],
} : {
    nav: ['About', 'Journey', 'Projects', 'Contact'], availability: 'Open to select collaborations', eyebrow: 'Digital product design & engineering', intro: 'I build digital', intro2: 'experiences with purpose.', lead: 'I’m Your Name — a product designer and developer turning complex ideas into clear, considered, human experiences.', work: 'Start a conversation', projects: 'Explore projects', scroll: 'Scroll to explore', cardTitle: 'Digital identity', cardCaption: 'Designed with care. Built with purpose.', aboutLabel: '01 / About', aboutTitle: 'Clarity in every layer.', aboutText: 'From the first sketch to the last detail in code, I build products that feel considered and solve real problems. The best outcomes happen where thoughtful design meets capable engineering.', principles: ['Product design', 'Front-end craft', 'Interaction & motion'], expertise: 'What I bring', skills: 'Tools of the trade', pathLabel: '02 / The journey', pathTitle: 'Work that shaped me.', pathText: 'A few chapters in a continuing practice of learning, making and collaborating.', filters: ['All', 'Experience', 'Projects', 'Writing'], projectLabel: '03 / Selected work', projectTitle: 'Made to make a difference.', projectText: 'Each project is a chance to ask a better question and shape a more thoughtful answer.', viewProject: 'View case study', nowLabel: '04 / Now', nowTitle: 'What I’m exploring now.', nowText: 'Exploring the intersection of interface design, creative tools and intelligent systems. Always curious about the next meaningful problem to solve.', nowTag: 'Open to new opportunities', contactLabel: '05 / Contact', contactTitle: 'Have something in mind?', contactText: 'If you have a challenge that needs considered design and thoughtful execution, I’d love to hear about it.', email: 'Say hello', footer: 'Thoughtfully made, carefully finished.', help: 'Need My Help?', themeLabel: 'Toggle theme', language: 'فا', resume: 'Resume', formTitle: 'Tell me what you’re making.', formText: 'A few details are enough to get us started.', typeLabel: 'I’m reaching out about', name: 'Your name', emailLabel: 'Email address', message: 'Tell me a little about the project or opportunity…', send: 'Send a message', close: 'Close', success: 'Your message is ready. I’ll be in touch soon.', required: 'Please enter your name, a valid email and a message.', contactTypes: [['project', 'Project proposal'], ['job', 'Job opportunity'], ['consulting', 'Consulting'], ['other', 'Something else']], skillNames: ['Product thinking', 'Design systems', 'Prototyping', 'Vue & React', 'TypeScript', 'CSS & motion'],
});

const filters = computed(() => copy.value.filters);
const filterKeys = ['all', 'work', 'project', 'writing'];
const entries = computed(() => isFa.value ? [
    { year: '۱۴۰۴', kind: 'work' as EntryKind, label: 'تجربه', title: 'طراحی محصول دیجیتال', meta: 'همکاری مستقل · اکنون', text: 'همراهی با تیم‌ها برای تبدیل نیازهای پیچیده به محصولات دیجیتال روشن و قابل استفاده.' },
    { year: '۱۴۰۳', kind: 'project' as EntryKind, label: 'پروژه', title: 'تجربه‌ای که تفاوت ساخت', meta: 'پژوهش · طراحی · توسعه', text: 'از تعریف مسئله تا نمونه تعاملی؛ یک پروژه مفهومی برای نمایش فرایند طراحی.' },
    { year: '۱۴۰۲', kind: 'writing' as EntryKind, label: 'یادداشت', title: 'چرا جزئیات کوچک اهمیت دارند؟', meta: 'طراحی محصول · ۶ دقیقه مطالعه', text: 'نگاهی به نقش جزئیات در ساخت تجربه‌هایی که به‌یادماندنی و قابل اعتماد هستند.' },
    { year: '۱۴۰۱', kind: 'learning' as EntryKind, label: 'یادگیری', title: 'ساختن برای وب', meta: 'طراحی و مهندسی', text: 'شروع مسیری میان پیکسل و کد؛ جایی که ایده‌ها شکل واقعی پیدا می‌کنند.' },
] : [
    { year: '2025', kind: 'work' as EntryKind, label: 'Experience', title: 'Independent product design', meta: 'Independent practice · Present', text: 'Partnering with teams to turn complex needs into clear, usable digital products.' },
    { year: '2024', kind: 'project' as EntryKind, label: 'Project', title: 'An experience made to matter', meta: 'Research · Design · Build', text: 'From framing the problem to an interactive prototype — a concept project showing the design process.' },
    { year: '2023', kind: 'writing' as EntryKind, label: 'Writing', title: 'Why the small details matter', meta: 'Product design · 6 min read', text: 'A note on how thoughtful details make digital experiences memorable and trustworthy.' },
    { year: '2022', kind: 'learning' as EntryKind, label: 'Learning', title: 'Making things for the web', meta: 'Design & engineering', text: 'A path between pixels and code, where ideas start to take shape.' },
]);
const filteredEntries = computed(() => selectedFilter.value === 'all' ? entries.value : entries.value.filter((entry) => entry.kind === selectedFilter.value));

const scrollTo = (id: string) => {
    menuOpen.value = false;
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
};
const toggleTheme = () => {
    theme.value = theme.value === 'dark' ? 'light' : 'dark';
    document.documentElement.classList.toggle('dark', theme.value === 'dark');
    localStorage.setItem('appearance', theme.value);
};
const toggleLocale = () => { locale.value = isFa.value ? 'en' : 'fa'; document.documentElement.lang = locale.value; document.documentElement.dir = isFa.value ? 'rtl' : 'ltr'; };
const onSubmit = (event: Event) => {
    const form = event.target as HTMLFormElement;
    if (!form.reportValidity()) { formError.value = true; return; }
    submitted.value = true;
    formError.value = false;
};
let observer: IntersectionObserver | undefined;
onMounted(() => {
    const saved = localStorage.getItem('appearance');
    theme.value = saved === 'light' ? 'light' : document.documentElement.classList.contains('dark') ? 'dark' : 'light';
    locale.value = document.documentElement.lang === 'en' ? 'en' : 'fa';
    document.documentElement.lang = locale.value;
    document.documentElement.dir = isFa.value ? 'rtl' : 'ltr';
    observer = new IntersectionObserver((items) => {
        const visible = items.filter((item) => item.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) activeSection.value = visible.target.id;
    }, { rootMargin: '-30% 0px -55% 0px', threshold: [0, .2, .5] });
    document.querySelectorAll('main section[id]').forEach((section) => observer?.observe(section));
});
onUnmounted(() => observer?.disconnect());
</script>

<template>
    <Head :title="isFa ? 'نام شما — طراح و سازنده محصول دیجیتال' : 'Your Name — Digital Product Designer & Builder'">
        <meta name="description" :content="copy.lead" />
        <meta name="theme-color" content="#111318" />
    </Head>
    <div class="folio" :class="{ 'folio--light': theme === 'light' }" :dir="isFa ? 'rtl' : 'ltr'">
        <header class="topbar">
            <a class="wordmark" href="#home" @click.prevent="scrollTo('home')" aria-label="Myfolio home"><span class="mark">m<span>.</span></span><span class="wordmark-name">myfolio</span></a>
            <nav class="desktop-nav" :aria-label="isFa ? 'پیمایش اصلی' : 'Main navigation'">
                <a v-for="(item, index) in copy.nav" :key="item" :href="`#${['about','journey','projects','contact'][index]}`" :class="{ active: activeSection === ['about','journey','projects','contact'][index] }" @click.prevent="scrollTo(['about','journey','projects','contact'][index]!)">{{ item }}</a>
            </nav>
            <div class="nav-actions">
                <a class="resume-link" href="#contact" @click.prevent="scrollTo('contact')"><span>{{ copy.resume }}</span><span class="arrow">↗</span></a>
                <button class="icon-button" :aria-label="copy.themeLabel" @click="toggleTheme"><span v-if="theme === 'dark'">☼</span><span v-else>☾</span></button>
                <button class="language-button" @click="toggleLocale">{{ copy.language }}</button>
                <button class="menu-button" :aria-label="isFa ? 'بازکردن منو' : 'Open menu'" :aria-expanded="menuOpen" @click="menuOpen = !menuOpen">{{ menuOpen ? '×' : '☰' }}</button>
            </div>
            <nav v-if="menuOpen" class="mobile-nav"><a v-for="(item, index) in copy.nav" :key="item" :href="`#${['about','journey','projects','contact'][index]}`" @click.prevent="scrollTo(['about','journey','projects','contact'][index]!)">{{ item }}<span>↗</span></a></nav>
        </header>

        <main>
            <section id="home" class="hero section-wrap">
                <div class="hero-copy">
                    <div class="availability"><span class="status-dot"></span>{{ copy.availability }}</div>
                    <p class="eyebrow">{{ copy.eyebrow }} <span class="eyebrow-line"></span></p>
                    <h1>{{ copy.intro }}<br /><span>{{ copy.intro2 }}</span></h1>
                    <p class="hero-lead">{{ copy.lead }}</p>
                    <div class="hero-actions"><button class="button button--primary" @click="contactOpen = true">{{ copy.work }} <span>↗</span></button><button class="text-action" @click="scrollTo('projects')">{{ copy.projects }} <span>↓</span></button></div>
                </div>
                <div class="identity-stage" aria-label="Abstract three-dimensional identity composition">
                    <div class="orbit orbit--one"></div><div class="orbit orbit--two"></div>
                    <div class="identity-card">
                        <div class="card-light"></div><div class="card-grid"></div>
                        <div class="card-top"><span class="card-index">MF—001</span><span class="card-orb"></span></div>
                        <div class="portrait"><div class="portrait-halo"></div><div class="portrait-shape"><span></span></div><div class="portrait-scan"></div></div>
                        <div class="card-caption"><div><span class="micro-label">{{ copy.cardTitle }}</span><strong>{{ isFa ? 'نام شما' : 'Your Name' }}</strong><span>{{ isFa ? 'طراح محصول · توسعه‌دهنده' : 'Product designer · Developer' }}</span></div><span class="card-arrow">↗</span></div>
                        <div class="card-edge"></div>
                    </div>
                    <div class="float-chip chip-a"><span class="chip-spark">✳</span> DESIGN <b>×</b> CODE</div>
                    <div class="float-chip chip-b"><span class="mini-wave">⌁</span> {{ isFa ? 'از ایده تا اجرا' : 'IDEA TO INTERFACE' }}</div>
                    <span class="stage-coordinate">35° 41' N&nbsp; / &nbsp;51° 25' E</span>
                    <div class="stage-caption"><span class="caption-line"></span>{{ copy.cardCaption }}</div>
                </div>
                <button class="scroll-hint" @click="scrollTo('about')"><span class="scroll-line"></span>{{ copy.scroll }}</button>
                <span class="hero-index">01 <i></i> 05</span>
            </section>

            <section id="about" class="about section-wrap content-section">
                <div class="section-heading"><p class="eyebrow">{{ copy.aboutLabel }}</p><h2>{{ copy.aboutTitle }}</h2></div>
                <div class="about-layout"><div class="about-copy"><p>{{ copy.aboutText }}</p><div class="principles"><span v-for="(item, index) in copy.principles" :key="item"><i>0{{ index + 1 }}</i>{{ item }}</span></div></div>
                    <div class="expertise"><p class="small-label">{{ copy.expertise }}</p><div class="expertise-list"><div v-for="(skill,index) in copy.skillNames.slice(0,3)" :key="skill" class="expertise-row"><span class="expertise-number">0{{ index + 1 }}</span><strong>{{ skill }}</strong><span>↗</span></div></div><p class="small-label tools-label">{{ copy.skills }}</p><div class="tool-list"><span>Figma</span><span>Vue.js</span><span>TypeScript</span><span>CSS</span><span>Prototyping</span></div></div>
                </div>
            </section>

            <section id="journey" class="journey section-wrap content-section">
                <div class="section-heading section-heading--row"><div><p class="eyebrow">{{ copy.pathLabel }}</p><h2>{{ copy.pathTitle }}</h2><p class="section-intro">{{ copy.pathText }}</p></div><div class="timeline-count"><strong>0{{ filteredEntries.length }}</strong><span>{{ isFa ? 'ایستگاه' : 'CHAPTERS' }}</span></div></div>
                <div class="filter-row" role="group" :aria-label="isFa ? 'فیلتر تایم‌لاین' : 'Filter timeline'"><button v-for="(filter,index) in filters" :key="filter" :class="{ selected: selectedFilter === filterKeys[index] }" @click="selectedFilter = filterKeys[index] || 'all'">{{ filter }}</button></div>
                <div class="timeline"><article v-for="(entry,index) in filteredEntries" :key="entry.title" class="timeline-item"><div class="timeline-year">{{ entry.year }}</div><span class="timeline-node" :class="`node--${entry.kind}`"></span><div class="timeline-content"><div class="entry-meta"><span class="entry-type">{{ entry.label }}</span><span>{{ entry.meta }}</span></div><h3>{{ entry.title }}</h3><p>{{ entry.text }}</p><span class="entry-index">0{{ index + 1 }}</span></div></article></div>
            </section>

            <section id="projects" class="projects section-wrap content-section">
                <div class="section-heading section-heading--row"><div><p class="eyebrow">{{ copy.projectLabel }}</p><h2>{{ copy.projectTitle }}</h2><p class="section-intro">{{ copy.projectText }}</p></div><span class="project-total">SELECTED<br />— 2022–25</span></div>
                <div class="project-showcase">
                    <article class="project-feature" tabindex="0" @click="contactOpen = true"><div class="project-art art--one"><div class="art-window"><div class="window-top"><i></i><i></i><i></i><span>STUDIO / 01</span></div><div class="window-body"><span class="art-kicker">A MORE HUMAN WEB</span><strong>Ideas<br />in motion<span>.</span></strong><div class="art-shapes"><i></i><i></i><i></i></div><span class="art-cta">EXPLORE THE EXPERIENCE&nbsp; ↗</span></div></div><div class="art-sphere"></div><span class="art-coordinate">FIG. 01 — INTERACTIVE STUDY</span></div><div class="project-info"><div><span class="project-kicker">01 / DIGITAL EXPERIENCE</span><h3>{{ isFa ? 'استودیو؛ یک تجربه تازه' : 'Studio — A new kind of experience' }}</h3><p>{{ isFa ? 'بازتعریف تجربه معرفی یک محصول دیجیتال با طراحی تعاملی و روایتی روشن.' : 'Reframing the way a digital product introduces itself through considered interaction and a clearer story.' }}</p></div><button :aria-label="copy.viewProject">↗</button></div></article>
                    <div class="project-secondary"><article class="mini-project" tabindex="0" @click="contactOpen = true"><div class="mini-art art--two"><div class="mobile-device"><span></span><i></i><b></b><small></small></div><div class="mini-sun"></div><span class="mini-art-label">FORM / 02</span></div><div class="mini-project-info"><div><span>02 / PRODUCT DESIGN</span><h3>{{ isFa ? 'شکل نو برای روزمره' : 'A new shape for everyday' }}</h3></div><span>↗</span></div></article><article class="project-note"><span class="note-mark">✳</span><p>{{ isFa ? 'پروژه خوب فقط دیده نمی‌شود؛ حس می‌شود.' : 'Good work is not just seen. It is felt.' }}</p><span class="note-signature">— MYFOLIO NOTES, NO. 04</span><button class="note-link" @click="scrollTo('contact')">{{ copy.work }} ↗</button></article></div>
                </div>
            </section>

            <section id="now" class="now-section section-wrap content-section"><div class="now-index"><span>04</span><i></i>{{ copy.nowLabel }}</div><div class="now-main"><p class="eyebrow">{{ isFa ? 'کنجکاوی، موتور حرکت است' : 'CURIOSITY KEEPS ME MOVING' }}</p><h2>{{ copy.nowTitle }}</h2><p>{{ copy.nowText }}</p><span class="now-pill"><i></i>{{ copy.nowTag }}</span></div><div class="now-visual"><div class="now-orbit orbit-a"></div><div class="now-orbit orbit-b"></div><span>∞</span><i>EXPLORING<br />WHAT’S NEXT</i></div></section>

            <section id="contact" class="contact section-wrap content-section"><div class="contact-top"><p class="eyebrow">{{ copy.contactLabel }}</p><span>MF / 2025</span></div><div class="contact-main"><div><p class="contact-overline">{{ isFa ? 'هر همکاری با یک گفت‌وگو آغاز می‌شود' : 'EVERY GOOD COLLABORATION STARTS WITH A CONVERSATION' }}</p><h2>{{ copy.contactTitle }}</h2><p class="contact-text">{{ copy.contactText }}</p></div><button class="contact-cta" @click="contactOpen = true"><span>{{ copy.email }}</span><i>↗</i></button></div><div class="contact-bottom"><a href="mailto:hello@myfolio.design">hello@myfolio.design <span>↗</span></a><span>{{ copy.footer }}</span><div class="social-links"><a href="https://www.linkedin.com" aria-label="LinkedIn">in</a><a href="https://github.com" aria-label="GitHub">gh</a><a href="https://www.behance.net" aria-label="Behance">Be</a></div></div></section>
        </main>

        <button class="floating-contact" @click="contactOpen = true"><span class="contact-pulse"></span>{{ copy.help }}<span class="floating-arrow">↗</span></button>
        <div v-if="contactOpen" class="drawer-backdrop" @click.self="contactOpen = false" @keydown.esc="contactOpen = false"><section class="contact-drawer" role="dialog" aria-modal="true" aria-labelledby="form-title"><button class="drawer-close" :aria-label="copy.close" @click="contactOpen = false">×</button><template v-if="!submitted"><p class="eyebrow">{{ copy.contactLabel }}</p><h2 id="form-title">{{ copy.formTitle }}</h2><p class="drawer-intro">{{ copy.formText }}</p><form @submit.prevent="onSubmit"><label>{{ copy.typeLabel }}<select v-model="contactType"><option v-for="item in copy.contactTypes" :key="item[0]" :value="item[0]">{{ item[1] }}</option></select></label><div class="form-pair"><label>{{ copy.name }}<input required name="name" autocomplete="name" /></label><label>{{ copy.emailLabel }}<input required name="email" type="email" autocomplete="email" /></label></div><label>{{ copy.message }}<textarea required name="message" rows="4" :placeholder="copy.message"></textarea></label><p v-if="formError" class="form-error">{{ copy.required }}</p><button class="button button--primary submit-button" type="submit">{{ copy.send }}<span>↗</span></button></form></template><div v-else class="form-success"><span>✳</span><h2>{{ isFa ? 'ممنون از پیامتان.' : 'Thanks for reaching out.' }}</h2><p>{{ copy.success }}</p><button class="button button--primary" @click="contactOpen = false; submitted = false">{{ copy.close }}</button></div></section></div>
        <div class="page-progress" :style="{ transform: `scaleX(${activeSection === 'contact' ? 1 : activeSection === 'projects' ? .78 : activeSection === 'journey' ? .56 : activeSection === 'about' ? .34 : .08})` }"></div>
    </div>
</template>
