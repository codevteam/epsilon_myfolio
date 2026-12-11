<script setup lang="ts">
import { Head, router, useForm } from '@inertiajs/vue3';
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
type Message = {
    id: number;
    sender_name: string;
    sender_email: string;
    body: string;
    read_at: string | null;
    created_at: string;
};
type Portfolio = {
    id: number;
    name: string;
    slug: string;
    requested_slug: string | null;
    address_status: 'not_requested' | 'pending' | 'approved' | 'rejected';
    status: 'pending' | 'approved' | 'blocked';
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
    entries: Entry[];
    skills: Skill[];
    aliases: { id: number; slug: string }[];
    messages: Message[];
};
const props = defineProps<{
    portfolio: Portfolio;
    isPlatformAdmin: boolean;
    accountStatus: 'pending' | 'approved' | 'blocked';
}>();
const locale = ref<'fa' | 'en'>(
    document.documentElement.lang === 'en' ? 'en' : 'fa',
);
const fa = computed(() => locale.value === 'fa');
const publicOrigin = window.location.origin;
const active = ref<'profile' | 'entries' | 'skills' | 'addresses' | 'messages' | 'theme'>('profile');
const editingEntry = ref<number | null>(null);
const menuOpen = ref(false);
const profileForm = useForm({
    name: props.portfolio.name,
    title: props.portfolio.title ?? '',
    title_fa: props.portfolio.title_fa ?? '',
    title_en: props.portfolio.title_en ?? '',
    bio: props.portfolio.bio ?? '',
    bio_en: props.portfolio.bio_en ?? '',
    contact_email: props.portfolio.contact_email ?? '',
    avatar_url: props.portfolio.avatar_url ?? '',
    github_url: props.portfolio.github_url ?? '',
    website_url: props.portfolio.website_url ?? '',
    theme: props.portfolio.theme,
});
const entryForm = useForm({
    kind: 'opensource',
    title: '',
    subtitle: '',
    summary: '',
    year: new Date().getFullYear(),
    url: '',
    repository_url: '',
    technologies: '',
});
const skillForm = useForm({ name: '', group_name: 'Technology' });
const aliasForm = useForm({ slug: '' });
const addressForm = useForm({ requested_slug: '' });
const canRequestAddress = computed(() => Boolean((profileForm.title_fa || profileForm.title_en || profileForm.title) && profileForm.bio && portfolio.entries.length && portfolio.skills.length));
const sections = computed(() => [
    {
        key: 'profile' as const,
        label: fa.value ? 'پروفایل' : 'Profile',
        icon: '◉',
    },
    {
        key: 'entries' as const,
        label: fa.value ? 'پروژه‌ها و مسیر' : 'Projects & journey',
        icon: '▤',
    },
    {
        key: 'skills' as const,
        label: fa.value ? 'مهارت‌ها' : 'Skills',
        icon: '⌘',
    },
    {
        key: 'addresses' as const,
        label: fa.value ? 'آدرس‌های رزومه' : 'Public addresses',
        icon: '↗',
    },
    {
        key: 'messages' as const,
        label: fa.value ? 'پیام‌های دریافتی' : 'Messages',
        icon: '✉',
    },
    {
        key: 'theme' as const,
        label: fa.value ? 'پوسته و نمایش' : 'Theme & display',
        icon: '◐',
    },
]);
function saveProfile() {
    profileForm.put('/dashboard/portfolio');
}
function saveEntry() {
    const options = {
        onSuccess: () => {
            editingEntry.value = null;
            entryForm.reset(
                'title',
                'subtitle',
                'summary',
                'url',
                'repository_url',
                'technologies',
            );
        },
    };
    if (editingEntry.value)
        entryForm.put(`/dashboard/entries/${editingEntry.value}`, options);
    else entryForm.post('/dashboard/entries', options);
}
function editEntry(entry: Entry) {
    editingEntry.value = entry.id;
    entryForm.kind = entry.kind;
    entryForm.title = entry.title;
    entryForm.subtitle = entry.subtitle ?? '';
    entryForm.summary = entry.summary ?? '';
    entryForm.year = entry.year ?? new Date().getFullYear();
    entryForm.url = entry.url ?? '';
    entryForm.repository_url = entry.repository_url ?? '';
    entryForm.technologies = (entry.technologies ?? []).join(', ');
}
function addSkill() {
    skillForm.post('/dashboard/skills', {
        onSuccess: () => skillForm.reset('name'),
    });
}
function addAlias() {
    aliasForm.post('/dashboard/aliases', {
        onSuccess: () => aliasForm.reset('slug'),
    });
}
function requestAddress() {
    addressForm.post('/dashboard/address-request');
}
function toggleMessage(messageId: number) {
    router.put(`/dashboard/messages/${messageId}/read`);
}
function statusLabel(status: string) {
    if (!fa.value) return status;
    return ({ pending: 'در انتظار بررسی', approved: 'تأییدشده', blocked: 'مسدود' } as Record<string, string>)[status] ?? status;
}
function remove(path: string) {
    if (window.confirm(fa.value ? 'این مورد حذف شود؟' : 'Remove this item?'))
        router.delete(path);
}
function switchLocale() {
    locale.value = fa.value ? 'en' : 'fa';
    document.documentElement.lang = locale.value;
    document.documentElement.dir = fa.value ? 'rtl' : 'ltr';
}
</script>

<template>
    <Head :title="fa ? 'مدیریت رزومه — Myfolio' : 'Portfolio CMS — Myfolio'" />
    <div class="cms" :dir="fa ? 'rtl' : 'ltr'">
        <aside class="cms-sidebar" :class="{ 'cms-sidebar--open': menuOpen }">
            <a class="cms-brand" href="/"
                ><span class="cms-mark">m<span>.</span></span
                ><span
                    >myfolio<span class="cms-brand-sub"
                        >STUDIO / CMS</span
                    ></span
                ></a
            >
            <p class="cms-nav-label">
                {{ fa ? 'مدیریت محتوا' : 'YOUR PORTFOLIO' }}
            </p>
            <nav aria-label="CMS navigation">
                <button
                    v-for="section in sections"
                    :key="section.key"
                    class="cms-nav-item"
                    :class="{ 'is-active': active === section.key }"
                    @click="
                        active = section.key;
                        menuOpen = false;
                    "
                >
                    <span class="cms-nav-icon">{{ section.icon }}</span
                    >{{ section.label }}
                </button>
            </nav>
            <div class="cms-sidebar-bottom">
                <a v-if="isPlatformAdmin" class="cms-nav-item" href="/dashboard/admin"
                    ><span class="cms-nav-icon">⚑</span
                    >{{ fa ? 'مدیریت کاربران' : 'User moderation' }}</a
                >
                <a v-if="portfolio.slug" class="cms-nav-item" :href="`/${portfolio.slug}`"
                    ><span class="cms-nav-icon">↗</span
                    >{{ fa ? 'مشاهدهٔ رزومه' : 'View portfolio' }}</a
                >
                <div class="cms-user">
                    <img
                        v-if="portfolio.avatar_url"
                        :src="portfolio.avatar_url"
                        alt=""
                    /><span v-else class="cms-avatar">{{
                        portfolio.name.slice(0, 1)
                    }}</span
                    ><span
                        ><strong>{{ portfolio.name }}</strong
                        ><small>{{
                            fa ? 'صاحب رزومه' : 'Portfolio owner'
                        }}</small></span
                    >
                </div>
            </div>
        </aside>
        <div class="cms-main">
            <header class="cms-topbar">
                <button
                    class="cms-menu-toggle"
                    :aria-label="fa ? 'بازکردن منو' : 'Open menu'"
                    @click="menuOpen = !menuOpen"
                >
                    ☰
                </button>
                <div class="cms-breadcrumb">
                    <span>Myfolio</span><i>/</i
                    ><strong>{{
                        sections.find((item) => item.key === active)?.label
                    }}</strong>
                </div>
                <div class="cms-top-actions">
                    <button class="cms-locale" @click="switchLocale">
                        {{ fa ? 'EN' : 'فا' }}</button
                    ><button class="cms-locale" @click="router.post('/logout')">{{ fa ? 'خروج' : 'Log out' }}</button
                    ><a v-if="portfolio.slug" class="cms-primary" :href="`/${portfolio.slug}`">{{
                        fa ? 'نمایش سایت ↗' : 'View website ↗'
                    }}</a>
                </div>
            </header>
            <main class="cms-content">
                <div class="cms-page-heading">
                    <div>
                        <p class="cms-overline">
                            {{
                                fa
                                    ? 'فضای کاری / MYFOLIO'
                                    : 'WORKSPACE / MYFOLIO'
                            }}
                        </p>
                        <h1>
                            {{
                                sections.find((item) => item.key === active)
                                    ?.label
                            }}
                        </h1>
                        <p>
                            {{
                                fa
                                    ? 'محتوا را ویرایش کنید و نتیجه را در سایت عمومی ببینید.'
                                    : 'Edit your content and see it on your public portfolio.'
                            }}
                        </p>
                    </div>
                </div>
                <aside class="cms-status-banner" :class="{ 'is-approved': accountStatus === 'approved' && portfolio.status === 'approved', 'is-blocked': accountStatus === 'blocked' || portfolio.status === 'blocked' }">
                    <strong>{{ fa ? 'وضعیت انتشار' : 'Publication status' }}</strong>
                    <span>{{ fa ? 'حساب:' : 'Account:' }} {{ statusLabel(accountStatus) }}</span>
                    <span>{{ fa ? 'رزومه:' : 'Resume:' }} {{ statusLabel(portfolio.status) }}</span>
                    <small v-if="accountStatus !== 'approved' || portfolio.status !== 'approved'">{{ fa ? 'برای نمایش عمومی، حساب و رزومه باید جداگانه توسط مدیر تأیید شوند.' : 'The account and resume must each be approved before public display.' }}</small>
                </aside>
                <aside v-if="active === 'profile' && !isPlatformAdmin" class="cms-onboarding">
                    <div class="onboarding-intro"><span>{{ fa ? 'مسیر ساخت رزومه' : 'YOUR RESUME JOURNEY' }}</span><strong>{{ fa ? 'قدم‌به‌قدم تا انتشار' : 'A guided path to publishing' }}</strong><p>{{ fa ? 'اول محتوایت را کامل کن، بعد نشانی دلخواهت را برای بررسی بفرست.' : 'Complete your content first, then request the address you want.' }}</p></div>
                    <div class="onboarding-steps"><span :class="{done: !!(profileForm.title_fa || profileForm.title_en || profileForm.title) && !!profileForm.bio}">1 · {{ fa ? 'معرفی' : 'Introduction' }}</span><span :class="{done: portfolio.entries.length > 0}">2 · {{ fa ? 'تجربه یا پروژه' : 'Experience or project' }}</span><span :class="{done: portfolio.skills.length > 0}">3 · {{ fa ? 'مهارت' : 'Skill' }}</span><span :class="{done: portfolio.address_status === 'approved'}">4 · {{ fa ? 'نشانی تأییدشده' : 'Approved address' }}</span></div>
                    <button class="onboarding-action" @click="active = !profileForm.bio ? 'profile' : !portfolio.entries.length ? 'entries' : !portfolio.skills.length ? 'skills' : 'addresses'">{{ fa ? 'ادامهٔ تکمیل رزومه' : 'Continue your resume' }} ↗</button>
                </aside>
                <section
                    v-if="active === 'profile'"
                    class="cms-panel cms-form-panel"
                >
                    <div class="cms-panel-heading">
                        <div>
                            <h2>
                                {{ fa ? 'اطلاعات عمومی' : 'Public profile' }}
                            </h2>
                            <p>
                                {{
                                    fa
                                        ? 'این اطلاعات مستقیماً در پوستهٔ سایت نمایش داده می‌شوند.'
                                        : 'These details appear on your selected public theme.'
                                }}
                            </p>
                        </div>
                    </div>
                    <form @submit.prevent="saveProfile">
                        <div class="cms-form-grid">
                            <label
                                >{{ fa ? 'نام کامل' : 'Full name'
                                }}<input
                                    v-model="profileForm.name"
                                    required
                                    maxlength="120" /></label
                            ><label
                                >{{
                                    fa
                                        ? 'عنوان حرفه‌ای (فارسی)'
                                        : 'Professional title (Persian)'
                                }}<input
                                    v-model="profileForm.title_fa"
                                    maxlength="180" /></label
                            ><label
                                >{{
                                    fa
                                        ? 'عنوان حرفه‌ای (انگلیسی)'
                                        : 'Professional title (English)'
                                }}<input
                                    v-model="profileForm.title_en"
                                    maxlength="180" /></label
                            ><label class="cms-field-wide"
                                >{{
                                    fa
                                        ? 'معرفی کوتاه (فارسی)'
                                        : 'About (Persian)'
                                }}<textarea
                                    v-model="profileForm.bio"
                                    rows="3"
                                    maxlength="2000"
                                /></label
                            ><label class="cms-field-wide"
                                >{{
                                    fa
                                        ? 'معرفی کوتاه (انگلیسی)'
                                        : 'About (English)'
                                }}<textarea
                                    v-model="profileForm.bio_en"
                                    rows="3"
                                    maxlength="2000"
                                /></label
                            ><label
                                >{{ fa ? 'ایمیل تماس' : 'Contact email'
                                }}<input
                                    v-model="profileForm.contact_email"
                                    type="email" /></label
                            ><label
                                >{{ fa ? 'نشانی تصویر' : 'Avatar image URL'
                                }}<input
                                    v-model="profileForm.avatar_url"
                                    type="url"
                                    placeholder="https://…" /></label
                            ><label
                                >{{ fa ? 'گیت‌هاب' : 'GitHub'
                                }}<input
                                    v-model="profileForm.github_url"
                                    type="url" /></label
                            ><label
                                >{{ fa ? 'وب‌سایت' : 'Website'
                                }}<input
                                    v-model="profileForm.website_url"
                                    type="url"
                            /></label>
                        </div>
                        <div class="cms-form-footer">
                            <span>{{
                                profileForm.recentlySuccessful
                                    ? fa
                                        ? 'ذخیره شد'
                                        : 'Saved'
                                    : fa
                                      ? 'محتوای عمومی رزومه'
                                      : 'Public portfolio content'
                            }}</span
                            ><button
                                class="cms-primary"
                                :disabled="profileForm.processing"
                            >
                                {{ fa ? 'ذخیرهٔ تغییرات' : 'Save changes' }}
                            </button>
                        </div>
                    </form>
                </section>
                <section
                    v-else-if="active === 'entries'"
                    class="cms-panel cms-form-panel"
                >
                    <div class="cms-panel-heading">
                        <div>
                            <h2>
                                {{
                                    editingEntry
                                        ? fa
                                            ? 'ویرایش پروژه یا تجربه'
                                            : 'Edit entry'
                                        : fa
                                          ? 'افزودن پروژه یا تجربه'
                                          : 'Add a project or entry'
                                }}
                            </h2>
                            <p>
                                {{
                                    fa
                                        ? 'مخزن گیت‌هاب و فناوری‌ها در کارت پروژه نمایش داده می‌شوند.'
                                        : 'Repository links and technologies appear on your public project cards.'
                                }}
                            </p>
                        </div>
                    </div>
                    <form @submit.prevent="saveEntry">
                        <div class="cms-form-grid">
                            <label
                                >{{ fa ? 'عنوان' : 'Title'
                                }}<input
                                    v-model="entryForm.title"
                                    required
                                    maxlength="180" /></label
                            ><label
                                >{{ fa ? 'نوع محتوا' : 'Type'
                                }}<select v-model="entryForm.kind">
                                    <option value="opensource">
                                        Open source
                                    </option>
                                    <option value="project">
                                        {{ fa ? 'پروژه' : 'Project' }}
                                    </option>
                                    <option value="work">
                                        {{
                                            fa
                                                ? 'تجربهٔ کاری'
                                                : 'Work experience'
                                        }}
                                    </option>
                                    <option value="writing">
                                        {{ fa ? 'نوشته' : 'Writing' }}
                                    </option>
                                    <option value="learning">
                                        {{ fa ? 'یادگیری' : 'Learning' }}
                                    </option>
                                </select></label
                            ><label
                                >{{ fa ? 'زیرعنوان' : 'Subtitle'
                                }}<input v-model="entryForm.subtitle" /></label
                            ><label
                                >{{ fa ? 'سال' : 'Year'
                                }}<input
                                    v-model.number="entryForm.year"
                                    type="number"
                                    min="1900"
                                    max="2100" /></label
                            ><label class="cms-field-wide"
                                >{{ fa ? 'توضیحات' : 'Summary'
                                }}<textarea
                                    v-model="entryForm.summary"
                                    rows="3"
                                /></label
                            ><label
                                >{{ fa ? 'پیوند پروژه' : 'Project URL'
                                }}<input
                                    v-model="entryForm.url"
                                    type="url" /></label
                            ><label
                                >{{ fa ? 'مخزن گیت‌هاب' : 'GitHub repository'
                                }}<input
                                    v-model="entryForm.repository_url"
                                    type="url" /></label
                            ><label class="cms-field-wide"
                                >{{
                                    fa
                                        ? 'فناوری‌ها با ویرگول جدا شوند'
                                        : 'Technologies, comma separated'
                                }}<input v-model="entryForm.technologies"
                            /></label>
                        </div>
                        <div class="cms-form-footer">
                            <span
                                >{{ portfolio.entries.length }}
                                {{ fa ? 'مورد ثبت‌شده' : 'entries' }}</span
                            ><button
                                class="cms-primary"
                                :disabled="entryForm.processing"
                            >
                                {{
                                    editingEntry
                                        ? fa
                                            ? 'ذخیرهٔ ویرایش'
                                            : 'Save entry'
                                        : `＋ ${fa ? 'افزودن مورد' : 'Add entry'}`
                                }}
                            </button>
                        </div>
                    </form>
                    <div class="cms-managed-list">
                        <article
                            v-for="entry in portfolio.entries"
                            :key="entry.id"
                        >
                            <div>
                                <strong>{{ entry.title }}</strong>
                                <p>{{ entry.subtitle }} · {{ entry.year }}</p>
                                <small>{{ entry.summary }}</small>
                            </div>
                            <div class="cms-row-actions">
                                <button
                                    class="cms-edit"
                                    @click="editEntry(entry)"
                                >
                                    {{ fa ? 'ویرایش' : 'Edit' }}</button
                                ><button
                                    class="cms-delete"
                                    @click="
                                        remove(`/dashboard/entries/${entry.id}`)
                                    "
                                >
                                    {{ fa ? 'حذف' : 'Delete' }}
                                </button>
                            </div>
                        </article>
                    </div>
                </section>
                <section
                    v-else-if="active === 'skills'"
                    class="cms-panel cms-form-panel"
                >
                    <div class="cms-panel-heading">
                        <div>
                            <h2>
                                {{
                                    fa
                                        ? 'مهارت‌ها و فناوری‌ها'
                                        : 'Skills & technologies'
                                }}
                            </h2>
                            <p>
                                {{
                                    fa
                                        ? 'موارد این فهرست در صفحهٔ عمومی رزومه دیده می‌شوند.'
                                        : 'These items are shown on your public portfolio.'
                                }}
                            </p>
                        </div>
                    </div>
                    <form class="cms-inline-form" @submit.prevent="addSkill">
                        <label
                            >{{ fa ? 'نام مهارت' : 'Skill name'
                            }}<input v-model="skillForm.name" required /></label
                        ><label
                            >{{ fa ? 'گروه' : 'Group'
                            }}<input v-model="skillForm.group_name" /></label
                        ><button
                            class="cms-primary"
                            :disabled="skillForm.processing"
                        >
                            ＋ {{ fa ? 'افزودن' : 'Add' }}
                        </button>
                    </form>
                    <div class="cms-managed-list">
                        <article
                            v-for="skill in portfolio.skills"
                            :key="skill.id"
                        >
                            <div>
                                <strong>{{ skill.name }}</strong
                                ><small>{{ skill.group_name }}</small>
                            </div>
                            <button
                                class="cms-delete"
                                @click="remove(`/dashboard/skills/${skill.id}`)"
                            >
                                {{ fa ? 'حذف' : 'Delete' }}
                            </button>
                        </article>
                    </div>
                </section>
                <section
                    v-else-if="active === 'addresses'"
                    class="cms-panel cms-form-panel"
                >
                    <div class="cms-panel-heading">
                        <div>
                            <h2>{{ fa ? 'آدرس‌های رزومهٔ شما' : 'Your resume addresses' }}</h2>
                            <p>{{ fa ? 'همهٔ آدرس‌ها به همین یک رزومه می‌رسند.' : 'Each address opens this same resume.' }}</p>
                        </div>
                    </div>
                    <p v-if="portfolio.slug" class="cms-canonical-address"><strong>{{ fa ? 'نشانی تأییدشده' : 'Approved address' }}</strong><a :href="`/${portfolio.slug}`" target="_blank" rel="noopener">{{ publicOrigin }}/{{ portfolio.slug }} ↗</a></p>
                    <div v-else-if="portfolio.requested_slug" class="cms-address-pending"><strong>{{ fa ? 'درخواست نشانی در انتظار بررسی' : 'Address request under review' }}</strong><p>{{ publicOrigin }}/{{ portfolio.requested_slug }}</p><small>{{ fa ? 'پس از تأیید مدیر، نشانی به رزومهٔ شما اختصاص می‌یابد.' : 'The address will belong to your resume after administrator approval.' }}</small></div>
                    <div v-else-if="portfolio.address_status === 'rejected'" class="cms-address-pending"><strong>{{ fa ? 'درخواست قبلی پذیرفته نشد' : 'Previous request was declined' }}</strong><small>{{ fa ? 'نشانی دیگری انتخاب و دوباره درخواست کنید.' : 'Choose another address and submit a new request.' }}</small></div>
                    <form v-if="!portfolio.slug && !portfolio.requested_slug" class="cms-inline-form" @submit.prevent="requestAddress">
                        <label>{{ fa ? 'نشانی دلخواه (پس از تأیید در ریشهٔ سایت)' : 'Requested address (assigned after approval)' }}<input v-model="addressForm.requested_slug" required pattern="[a-z0-9]+(-[a-z0-9]+)*" maxlength="80" placeholder="your-name" /><small>{{ publicOrigin }}/{{ addressForm.requested_slug || 'your-name' }}</small></label>
                        <button class="cms-primary" :disabled="addressForm.processing || !canRequestAddress">{{ fa ? 'ارسال درخواست' : 'Request address' }}</button>
                        <small v-if="addressForm.errors.requested_slug || addressForm.errors.address" class="cms-error">{{ addressForm.errors.requested_slug || addressForm.errors.address }}</small>
                    </form>
                    <p v-if="!portfolio.entries.length || !portfolio.skills.length || !(profileForm.title_fa || profileForm.title_en || profileForm.title) || !profileForm.bio" class="cms-address-hint">{{ fa ? 'برای درخواست نشانی، عنوان حرفه‌ای و معرفی را ذخیره کنید و دست‌کم یک تجربه/پروژه و یک مهارت بیفزایید.' : 'To request an address, save a professional title and bio, then add at least one entry and one skill.' }}</p>
                    <form v-if="portfolio.slug" class="cms-inline-form" @submit.prevent="addAlias">
                        <label>{{ fa ? 'آدرس جایگزین' : 'Additional address' }}<input v-model="aliasForm.slug" required pattern="[a-z0-9]+(-[a-z0-9]+)*" maxlength="80" placeholder="my-portfolio" /></label>
                        <button class="cms-primary" :disabled="aliasForm.processing">＋ {{ fa ? 'رزرو آدرس' : 'Reserve address' }}</button>
                    </form>
                    <div class="cms-managed-list">
                        <article v-for="alias in portfolio.aliases" :key="alias.id">
                            <a :href="`/${alias.slug}`" target="_blank" rel="noopener">{{ publicOrigin }}/{{ alias.slug }} ↗</a>
                            <button class="cms-delete" @click="remove(`/dashboard/aliases/${alias.id}`)">{{ fa ? 'حذف' : 'Remove' }}</button>
                        </article>
                    </div>
                </section>
                <section
                    v-else-if="active === 'messages'"
                    class="cms-panel cms-form-panel"
                >
                    <div class="cms-panel-heading">
                        <div>
                            <h2>{{ fa ? 'پیام‌های رزومهٔ شما' : 'Messages for your resume' }}</h2>
                            <p>{{ fa ? 'پیام‌ها به همین رزومه متصل می‌شوند و فقط در حساب شما دیده می‌شوند.' : 'Messages belong to this resume and are visible only in your owner workspace.' }}</p>
                        </div>
                        <span>{{ portfolio.messages.filter((message) => !message.read_at).length }} {{ fa ? 'خوانده‌نشده' : 'unread' }}</span>
                    </div>
                    <div v-if="portfolio.messages.length" class="cms-managed-list">
                        <article v-for="message in portfolio.messages" :key="message.id" :class="{ 'cms-message-unread': !message.read_at }">
                            <div class="cms-message-content">
                                <strong>{{ message.sender_name }}</strong>
                                <a :href="`mailto:${message.sender_email}`">{{ message.sender_email }}</a>
                                <p>{{ message.body }}</p>
                                <small>{{ new Date(message.created_at).toLocaleString(fa ? 'fa-IR' : 'en-US') }}</small>
                            </div>
                            <button class="cms-edit" @click="toggleMessage(message.id)">{{ message.read_at ? (fa ? 'خوانده‌نشده' : 'Mark unread') : (fa ? 'خوانده شد' : 'Mark read') }}</button>
                        </article>
                    </div>
                    <div v-else class="cms-empty">
                        <strong>{{ fa ? 'هنوز پیامی دریافت نشده' : 'No messages yet' }}</strong>
                        <p>{{ fa ? 'پیام‌های فرم تماس پس از ارسال در این بخش نمایش داده می‌شوند.' : 'Messages submitted through your contact form will appear here.' }}</p>
                    </div>
                </section>
                <section v-else class="cms-panel cms-form-panel">
                    <div class="cms-panel-heading">
                        <div>
                            <h2>
                                {{ fa ? 'انتخاب پوسته' : 'Choose your theme' }}
                            </h2>
                            <p>
                                {{
                                    fa
                                        ? 'هر زمان می‌توانید ظاهر عمومی رزومه را تغییر دهید.'
                                        : 'You can change your public portfolio design at any time.'
                                }}
                            </p>
                        </div>
                    </div>
                    <form @submit.prevent="saveProfile">
                        <div class="cms-theme-options">
                            <label
                                class="cms-theme-choice"
                                :class="{
                                    selected: profileForm.theme === 'myfolio',
                                }"
                                ><input
                                    v-model="profileForm.theme"
                                    type="radio"
                                    value="myfolio"
                                /><span
                                    class="theme-swatch theme-swatch--myfolio"
                                ></span
                                ><strong>Myfolio</strong
                                ><small>{{
                                    fa
                                        ? 'پوستهٔ تیره با رنگ‌های بنفش و فیروزه‌ای، مناسب پروفایل توسعه‌دهنده.'
                                        : 'Dark, purple and teal portfolio design inspired by myfolio.ir.'
                                }}</small></label
                            ><label
                                class="cms-theme-choice"
                                :class="{
                                    selected: profileForm.theme === 'classic',
                                }"
                                ><input
                                    v-model="profileForm.theme"
                                    type="radio"
                                    value="classic"
                                /><span
                                    class="theme-swatch theme-swatch--classic"
                                ></span
                                ><strong>{{ fa ? 'کلاسیک' : 'Classic' }}</strong
                                ><small>{{
                                    fa
                                        ? 'پوستهٔ تحریریه‌ای فعلی Myfolio با رنگ سبز.'
                                        : 'The original editorial Myfolio layout with green accents.'
                                }}</small></label
                            >
                        </div>
                        <div class="cms-form-footer">
                            <span>{{
                                fa
                                    ? 'انتخاب پوسته برای رزومهٔ عمومی'
                                    : 'Theme for your public portfolio'
                            }}</span
                            ><button
                                class="cms-primary"
                                :disabled="profileForm.processing"
                            >
                                {{ fa ? 'ذخیرهٔ پوسته' : 'Save theme' }}
                            </button>
                        </div>
                    </form>
                </section>
                <footer class="cms-footer">
                    <span>MYFOLIO CMS</span
                    ><span>{{
                        fa
                            ? 'ساخته‌شده برای روایت حرفه‌ای شما'
                            : 'Made for your professional story'
                    }}</span>
                </footer>
            </main>
        </div>
    </div>
</template>
