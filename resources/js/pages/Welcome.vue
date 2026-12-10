<script setup lang="ts">
import { Head } from '@inertiajs/vue3';
import { computed, nextTick, onMounted, onUnmounted, ref, watch } from 'vue';

type Locale = 'fa' | 'en';
type EntryKind = 'work' | 'project' | 'writing' | 'learning' | 'certificate' | 'achievement' | 'opensource';

const locale = ref<Locale>('fa');
const theme = ref<'dark' | 'light'>('dark');
const contactOpen = ref(false);
const contactCloseButton = ref<HTMLButtonElement | null>(null);
const projectOpen = ref(false);
const menuOpen = ref(false);
const activeSection = ref('home');
const sectionIds = ['home', 'about', 'journey', 'projects', 'now', 'contact'];
const activeSectionNumber = computed(() => String(sectionIds.indexOf(activeSection.value) + 1).padStart(2, '0'));
const selectedFilter = ref('all');
const selectedYear = ref('all');
const chronologicalOrder = ref<'newest' | 'oldest'>('newest');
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
    filters: ['همه', 'تجربه', 'پروژه', 'گواهی', 'تحصیل', 'دستاورد', 'متن‌باز', 'یادداشت'], year: 'سال', order: 'ترتیب', newest: 'تازه‌تر', oldest: 'قدیمی‌تر', emptyTimeline: 'موردی با این فیلترها پیدا نشد.', demo: 'مطالعهٔ مفهومی · نمونهٔ نمایشی',
    projectLabel: '03 / پروژه‌های منتخب', projectTitle: 'ساخته‌شده برای اثرگذاری.', projectText: 'هر پروژه فرصتی است برای پرسیدن سؤال بهتر و ساختن پاسخ دقیق‌تر.',
    viewProject: 'مشاهده مطالعه موردی',
    nowLabel: '04 / اکنون', nowTitle: 'در حال حاضر روی چه چیزی کار می‌کنم؟', nowText: 'در حال کاوش در پیوند طراحی رابط، ابزارهای خلاقانه و سیستم‌های هوشمند هستم؛ همیشه مشتاق مسئله‌ای هستم که ارزش حل‌کردن داشته باشد.', nowTag: 'پذیرای فرصت‌های تازه',
    contactLabel: '05 / تماس', contactTitle: 'چیزی خوب بسازیم؟', contactText: 'اگر مسئله‌ای دارید که به نگاه طراحی و اجرای دقیق نیاز دارد، خوشحال می‌شوم درباره‌اش بشنوم.', email: 'سلام کنید', footer: 'با فکر ساخته شد؛ با دقت پرداخت شد.',
    help: 'به کمکت نیاز دارم', themeLabel: 'تغییر پوسته', language: 'EN', resume: 'رزومه',
    formTitle: 'از پروژه‌تان بگویید.', formText: 'چند خط درباره چیزی که در ذهن دارید بنویسید.', typeLabel: 'موضوع پیام', name: 'نام', emailLabel: 'ایمیل', message: 'درباره پروژه یا فرصت همکاری بنویسید…', send: 'ارسال پیام', close: 'بستن', success: 'پیامتان آماده شد؛ به‌زودی با شما در تماس خواهم بود.', required: 'لطفاً نام، ایمیل معتبر و پیام خود را وارد کنید.',
    contactTypes: [['project', 'پیشنهاد پروژه'], ['job', 'فرصت شغلی'], ['consulting', 'مشاوره'], ['other', 'پیام عمومی']],
    skillNames: ['طراحی تجربه کاربری', 'سیستم‌های طراحی', 'نمونه‌سازی', 'Vue & React', 'TypeScript', 'CSS و حرکت'],
} : {
    nav: ['About', 'Journey', 'Projects', 'Contact'], availability: 'Open to select collaborations', eyebrow: 'Digital product design & engineering', intro: 'I build digital', intro2: 'experiences with purpose.', lead: 'I’m Your Name — a product designer and developer turning complex ideas into clear, considered, human experiences.', work: 'Start a conversation', projects: 'Explore projects', scroll: 'Scroll to explore', cardTitle: 'Digital identity', cardCaption: 'Designed with care. Built with purpose.', aboutLabel: '01 / About', aboutTitle: 'Clarity in every layer.', aboutText: 'From the first sketch to the last detail in code, I build products that feel considered and solve real problems. The best outcomes happen where thoughtful design meets capable engineering.', principles: ['Product design', 'Front-end craft', 'Interaction & motion'], expertise: 'What I bring', skills: 'Tools of the trade', pathLabel: '02 / The journey', pathTitle: 'Work that shaped me.', pathText: 'A few chapters in a continuing practice of learning, making and collaborating.', filters: ['All', 'Experience', 'Projects', 'Certificates', 'Education', 'Achievements', 'Open source', 'Writing'], year: 'Year', order: 'Order', newest: 'Newest first', oldest: 'Oldest first', emptyTimeline: 'No entries match these filters.', demo: 'Concept study · Demonstration', projectLabel: '03 / Selected work', projectTitle: 'Made to make a difference.', projectText: 'Each project is a chance to ask a better question and shape a more thoughtful answer.', viewProject: 'View case study', nowLabel: '04 / Now', nowTitle: 'What I’m exploring now.', nowText: 'Exploring the intersection of interface design, creative tools and intelligent systems. Always curious about the next meaningful problem to solve.', nowTag: 'Open to new opportunities', contactLabel: '05 / Contact', contactTitle: 'Have something in mind?', contactText: 'If you have a challenge that needs considered design and thoughtful execution, I’d love to hear about it.', email: 'Say hello', footer: 'Thoughtfully made, carefully finished.', help: 'Need My Help?', themeLabel: 'Toggle theme', language: 'فا', resume: 'Resume', formTitle: 'Tell me what you’re making.', formText: 'A few details are enough to get us started.', typeLabel: 'I’m reaching out about', name: 'Your name', emailLabel: 'Email address', message: 'Tell me a little about the project or opportunity…', send: 'Send a message', close: 'Close', success: 'Your message is ready. I’ll be in touch soon.', required: 'Please enter your name, a valid email and a message.', contactTypes: [['project', 'Project proposal'], ['job', 'Job opportunity'], ['consulting', 'Consulting'], ['other', 'Something else']], skillNames: ['Product thinking', 'Design systems', 'Prototyping', 'Vue & React', 'TypeScript', 'CSS & motion'],
});

const filters = computed(() => copy.value.filters);
const filterKeys: Array<EntryKind | 'all'> = ['all', 'work', 'project', 'certificate', 'learning', 'achievement', 'opensource', 'writing'];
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
const timelineYears = computed(() => [...new Set(entries.value.map((entry) => entry.year))]);
const filteredEntries = computed(() => {
    const matched = entries.value.filter((entry) =>
        (selectedFilter.value === 'all' || entry.kind === selectedFilter.value)
        && (selectedYear.value === 'all' || entry.year === selectedYear.value),
    );
    const sorted = [...matched].sort((a, b) => a.year.localeCompare(b.year, locale.value, { numeric: true }));
    return chronologicalOrder.value === 'newest' ? sorted.reverse() : sorted;
});

const tiltIdentityCard = (event: PointerEvent) => {
    if (event.pointerType !== 'mouse' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const stage = event.currentTarget as HTMLElement;
    const bounds = stage.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    stage.style.setProperty('--space-tilt-y', `${(x * 8).toFixed(2)}deg`);
    stage.style.setProperty('--space-tilt-x', `${(-y * 6).toFixed(2)}deg`);
    stage.style.setProperty('--light-x', `${((x + 0.5) * 100).toFixed(1)}%`);
    stage.style.setProperty('--light-y', `${((y + 0.5) * 100).toFixed(1)}%`);
};

const resetIdentityCard = (event: PointerEvent) => {
    const stage = event.currentTarget as HTMLElement;
    stage.style.setProperty('--space-tilt-x', '0deg');
    stage.style.setProperty('--space-tilt-y', '0deg');
    stage.style.setProperty('--light-x', '68%');
    stage.style.setProperty('--light-y', '28%');
};

const openProject = () => {
    const slug = 'studio-interactive-identity';
    const localePrefix = isFa.value ? 'fa' : 'en';
    window.history.pushState({ myfolioProject: true }, '', `/${localePrefix}/posts/${slug}`);
    projectOpen.value = true;
};

const closeProject = () => {
    if (window.history.state?.myfolioProject) window.history.back();
    else projectOpen.value = false;
};

const syncProjectHistory = () => {
    projectOpen.value = window.location.pathname.includes('/posts/studio-interactive-identity');
};

const handleProjectEscape = (event: KeyboardEvent) => {
    if (event.key !== 'Escape') return;
    if (projectOpen.value) closeProject();
    else if (contactOpen.value) contactOpen.value = false;
};

let contactPreviousFocus: HTMLElement | null = null;
watch(contactOpen, async (isOpen) => {
    if (isOpen) {
        contactPreviousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
        await nextTick();
        contactCloseButton.value?.focus();
    } else {
        contactPreviousFocus?.focus();
        contactPreviousFocus = null;
    }
});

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
    window.addEventListener('popstate', syncProjectHistory);
    window.addEventListener('keydown', handleProjectEscape);
    observer = new IntersectionObserver((items) => {
        const visible = items.filter((item) => item.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) activeSection.value = visible.target.id;
    }, { rootMargin: '-30% 0px -55% 0px', threshold: [0, .2, .5] });
    document.querySelectorAll('main section[id]').forEach((section) => observer?.observe(section));
});
onUnmounted(() => { observer?.disconnect(); window.removeEventListener('popstate', syncProjectHistory); window.removeEventListener('keydown', handleProjectEscape); });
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
                <a class="resume-link" href="/resume.pdf" download><span>{{ copy.resume }}</span><span class="download-icon" aria-hidden="true">↓</span></a>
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
                    <div class="hero-actions"><button class="text-action" @click="scrollTo('projects')">{{ copy.projects }} <span>↓</span></button></div>
                </div>
                <div class="identity-stage" :aria-label="isFa ? 'کارت هویت سه‌بعدی' : 'Three-dimensional identity card composition'" @pointermove="tiltIdentityCard" @pointerleave="resetIdentityCard">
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
                    <span class="stage-coordinate">MF&nbsp; / &nbsp;IDENTITY 001</span>
                    <div class="stage-caption"><span class="caption-line"></span>{{ copy.cardCaption }}</div>
                </div>
                <button class="scroll-hint" @click="scrollTo('about')"><span class="scroll-line"></span>{{ copy.scroll }}</button>
            </section>

            <section id="about" class="about section-wrap content-section">
                <div class="section-heading"><p class="eyebrow">{{ copy.aboutLabel }}</p><h2>{{ copy.aboutTitle }}</h2></div>
                <div class="about-layout"><div class="about-copy"><p>{{ copy.aboutText }}</p><div class="principles"><span v-for="(item, index) in copy.principles" :key="item"><i>0{{ index + 1 }}</i>{{ item }}</span></div></div>
                    <div class="expertise"><p class="small-label">{{ copy.expertise }}</p><div class="expertise-list"><div v-for="(skill,index) in copy.skillNames.slice(0,3)" :key="skill" class="expertise-row"><span class="expertise-number">0{{ index + 1 }}</span><strong>{{ skill }}</strong></div></div><p class="small-label tools-label">{{ copy.skills }}</p><div class="tool-list"><span>Figma</span><span>Vue.js</span><span>TypeScript</span><span>CSS</span><span>Prototyping</span></div></div>
                </div>
            </section>

            <section id="journey" class="journey section-wrap content-section">
                <div class="section-heading section-heading--row"><div><p class="eyebrow">{{ copy.pathLabel }}</p><h2>{{ copy.pathTitle }}</h2><p class="section-intro">{{ copy.pathText }}</p></div><div class="timeline-count"><strong>0{{ filteredEntries.length }}</strong><span>{{ isFa ? 'ایستگاه' : 'CHAPTERS' }}</span></div></div>
                <div class="filter-row" role="group" :aria-label="isFa ? 'فیلتر تایم‌لاین' : 'Filter timeline'"><button v-for="(filter,index) in filters" :key="filter" :class="{ selected: selectedFilter === filterKeys[index] }" :aria-pressed="selectedFilter === filterKeys[index]" @click="selectedFilter = filterKeys[index] || 'all'">{{ filter }}</button></div>
                <div class="timeline-controls"><label>{{ copy.year }} <select v-model="selectedYear"><option value="all">{{ isFa ? 'همه سال‌ها' : 'All years' }}</option><option v-for="year in timelineYears" :key="year" :value="year">{{ year }}</option></select></label><label>{{ copy.order }} <select :value="chronologicalOrder" @change="chronologicalOrder = ($event.target as HTMLSelectElement).value as 'newest' | 'oldest'"><option value="newest">{{ copy.newest }}</option><option value="oldest">{{ copy.oldest }}</option></select></label></div>
                <div v-if="filteredEntries.length" class="timeline"><article v-for="entry in filteredEntries" :key="entry.title" class="timeline-item" :class="`timeline-item--${entry.kind}`"><div class="timeline-marker"><span class="timeline-node" :class="`node--${entry.kind}`"></span><span class="timeline-year">{{ entry.year }}</span></div><a class="timeline-content" :href="entry.kind === 'project' ? `/${locale}/posts/studio-interactive-identity` : entry.kind === 'writing' ? '#projects' : entry.kind === 'learning' ? '#about' : '#contact'" @click.prevent="entry.kind === 'project' ? openProject() : scrollTo(entry.kind === 'writing' ? 'projects' : entry.kind === 'learning' ? 'about' : 'contact')"><div class="entry-meta"><span class="entry-type">{{ entry.label }}</span><span>{{ entry.meta }}</span></div><h3>{{ entry.title }}</h3><p>{{ entry.text }}</p><span class="entry-open" aria-hidden="true">↗</span></a></article></div><p v-else class="timeline-empty" role="status">{{ copy.emptyTimeline }}</p>
            </section>

            <section id="projects" class="projects section-wrap content-section">
                <div class="section-heading section-heading--row"><div><p class="eyebrow">{{ copy.projectLabel }}</p><h2>{{ copy.projectTitle }}</h2><p class="section-intro">{{ copy.projectText }}</p></div><span class="project-total">{{ copy.demo }}<br />— CONCEPT 01</span></div>
                <div class="project-showcase">
                    <article class="project-feature"><button class="project-open" type="button" @click="openProject"><div class="project-art art--one"><div class="art-window"><div class="window-top"><i></i><i></i><i></i><span>STUDIO / 01</span></div><div class="window-body"><span class="art-kicker">A MORE HUMAN WEB</span><strong>Ideas<br />in motion<span>.</span></strong><div class="art-shapes"><i></i><i></i><i></i></div><span class="art-cta">{{ copy.viewProject }}&nbsp; ↗</span></div></div><div class="art-sphere"></div><span class="art-coordinate">FIG. 01 — INTERACTIVE STUDY</span></div><span class="sr-only">{{ copy.viewProject }}</span></button><div class="project-info"><div><span class="project-kicker">01 / DIGITAL EXPERIENCE</span><h3>{{ isFa ? 'استودیو؛ یک تجربه تازه' : 'Studio — A new kind of experience' }}</h3><p>{{ isFa ? 'بازتعریف تجربه معرفی یک محصول دیجیتال با طراحی تعاملی و روایتی روشن.' : 'Reframing the way a digital product introduces itself through considered interaction and a clearer story.' }}</p></div><button :aria-label="copy.viewProject" @click="openProject">↗</button></div></article>
                    <div class="project-secondary"><article class="mini-project" tabindex="0" @click="contactOpen = true"><div class="mini-art art--two"><div class="mobile-device"><span></span><i></i><b></b><small></small></div><div class="mini-sun"></div><span class="mini-art-label">FORM / 02</span></div><div class="mini-project-info"><div><span>02 / PRODUCT DESIGN</span><h3>{{ isFa ? 'شکل نو برای روزمره' : 'A new shape for everyday' }}</h3></div><span>↗</span></div></article><article class="project-note"><span class="note-mark">✳</span><p>{{ isFa ? 'پروژه خوب فقط دیده نمی‌شود؛ حس می‌شود.' : 'Good work is not just seen. It is felt.' }}</p><span class="note-signature">— MYFOLIO NOTES, NO. 04</span><button class="note-link" @click="scrollTo('contact')">{{ copy.work }} ↗</button></article></div>
                </div>
            </section>

            <section id="now" class="now-section section-wrap content-section"><div class="now-index"><span>04</span><i></i>{{ copy.nowLabel }}</div><div class="now-main"><p class="eyebrow">{{ isFa ? 'کنجکاوی، موتور حرکت است' : 'CURIOSITY KEEPS ME MOVING' }}</p><h2>{{ copy.nowTitle }}</h2><p>{{ copy.nowText }}</p><span class="now-pill"><i></i>{{ copy.nowTag }}</span></div><div class="now-visual"><div class="now-orbit orbit-a"></div><div class="now-orbit orbit-b"></div><span>∞</span><i>EXPLORING<br />WHAT’S NEXT</i></div></section>

            <section id="contact" class="contact section-wrap content-section"><div class="contact-main"><div><p class="contact-overline">{{ isFa ? 'هر همکاری با یک گفت‌وگو آغاز می‌شود' : 'EVERY GOOD COLLABORATION STARTS WITH A CONVERSATION' }}</p><h2>{{ copy.contactTitle }}</h2><p class="contact-text">{{ copy.contactText }}</p></div><button class="contact-cta" @click="contactOpen = true"><span>{{ copy.email }}</span><i>↗</i></button></div><div class="contact-bottom"><a href="mailto:hello@myfolio.design">hello@myfolio.design <span>↗</span></a><span>{{ copy.footer }}</span><div class="social-links"><a href="https://www.linkedin.com" aria-label="LinkedIn">in</a><a href="https://github.com" aria-label="GitHub">gh</a><a href="https://www.behance.net" aria-label="Behance">Be</a></div></div></section>
        </main>

        <nav class="section-rail" :aria-label="isFa ? 'پیمایش بخش‌ها' : 'Section navigation'"><span class="section-rail-count">{{ activeSectionNumber }} <i></i> 06</span><a v-for="(id,index) in sectionIds" :key="id" :href="`#${id}`" :class="{ active: activeSection === id }" :aria-label="`${isFa ? 'بخش' : 'Section'} ${index + 1}`" :aria-current="activeSection === id ? 'location' : undefined" @click.prevent="scrollTo(id)"><span></span></a></nav>
        <button class="floating-contact" @click="contactOpen = true"><span class="contact-pulse"></span>{{ copy.help }}<span class="floating-arrow">↗</span></button>
        <div v-if="contactOpen" class="drawer-backdrop" @click.self="contactOpen = false"><section class="contact-drawer" role="dialog" aria-modal="true" aria-labelledby="form-title"><button ref="contactCloseButton" class="drawer-close" :aria-label="copy.close" @click="contactOpen = false">×</button><template v-if="!submitted"><p class="eyebrow">{{ copy.contactLabel }}</p><h2 id="form-title">{{ copy.formTitle }}</h2><p class="drawer-intro">{{ copy.formText }}</p><form @submit.prevent="onSubmit"><label>{{ copy.typeLabel }}<select v-model="contactType"><option v-for="item in copy.contactTypes" :key="item[0]" :value="item[0]">{{ item[1] }}</option></select></label><div class="form-pair"><label>{{ copy.name }}<input required name="name" autocomplete="name" /></label><label>{{ copy.emailLabel }}<input required name="email" type="email" autocomplete="email" /></label></div><label>{{ copy.message }}<textarea required name="message" rows="4" :placeholder="copy.message"></textarea></label><p v-if="formError" class="form-error">{{ copy.required }}</p><button class="button button--primary submit-button" type="submit">{{ copy.send }}<span>↗</span></button></form></template><div v-else class="form-success"><span>✳</span><h2>{{ isFa ? 'ممنون از پیامتان.' : 'Thanks for reaching out.' }}</h2><p>{{ copy.success }}</p><button class="button button--primary" @click="contactOpen = false; submitted = false">{{ copy.close }}</button></div></section></div>
        <div v-if="projectOpen" class="project-overlay-backdrop" @click.self="closeProject" @keydown.esc="closeProject"><article class="project-overlay" role="dialog" aria-modal="true" :aria-label="isFa ? 'مطالعهٔ موردی استودیو' : 'Studio case study'"><button class="project-overlay-close" type="button" :aria-label="isFa ? 'بازگشت به صفحهٔ اصلی' : 'Back to portfolio'" @click="closeProject">×</button><p class="eyebrow">{{ isFa ? 'مطالعهٔ مفهومی · پروژهٔ نمایشی' : 'Concept study · Demonstration project' }}</p><h2>{{ isFa ? 'استودیو؛ تجربه‌ای برای وب انسانی‌تر' : 'Studio — a more human web experience' }}</h2><p class="project-overlay-lead">{{ isFa ? 'یک مطالعهٔ مفهومی دربارهٔ روایت و طراحی تعاملی برای معرفی محصول دیجیتال.' : 'A concept study in storytelling and interaction for introducing a digital product.' }}</p><div class="project-overlay-art art--one"><div class="art-window"><div class="window-top"><i></i><i></i><i></i><span>STUDIO / 01</span></div><div class="window-body"><span class="art-kicker">A MORE HUMAN WEB</span><strong>Ideas<br />in motion<span>.</span></strong><div class="art-shapes"><i></i><i></i><i></i></div></div></div></div><div class="case-study-grid"><section><h3>{{ isFa ? 'چالش' : 'Challenge' }}</h3><p>{{ isFa ? 'ساخت روایتی روشن برای معرفی محصول، بدون آن‌که تعامل مزاحم فهم محتوا شود.' : 'Create a clear product story while keeping interaction supportive of the content.' }}</p></section><section><h3>{{ isFa ? 'نقش و رویکرد' : 'Role & approach' }}</h3><p>{{ isFa ? 'مطالعهٔ مفهومی طراحی محصول؛ از ساختار محتوا تا نمونهٔ تعاملی و جزئیات بصری.' : 'A product design concept spanning content structure, interaction prototype and visual craft.' }}</p></section><section><h3>{{ isFa ? 'فناوری‌ها' : 'Technology' }}</h3><p>Vue · TypeScript · CSS 3D</p></section><section><h3>{{ isFa ? 'نتیجه' : 'Outcome' }}</h3><p>{{ isFa ? 'این صفحه نمونهٔ نمایشی است؛ نتیجهٔ عددی یا ادعای عملکرد واقعی به آن نسبت داده نشده است.' : 'This is a demonstration concept; no real-world metrics or performance claims are implied.' }}</p></section></div><button class="text-action case-back" type="button" @click="closeProject">{{ isFa ? 'بازگشت به نمونه‌کارها' : 'Back to selected work' }} <span>↗</span></button></article></div>
        <div class="page-progress" :style="{ transform: `scaleX(${activeSection === 'contact' ? 1 : activeSection === 'projects' ? .78 : activeSection === 'journey' ? .56 : activeSection === 'about' ? .34 : .08})` }"></div>
    </div>
</template>
