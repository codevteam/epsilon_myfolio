<script setup lang="ts">
import ThemePortfolio from '@/components/ThemePortfolio.vue';
import ClassicPortfolio from '@/components/ClassicPortfolio.vue';
import Landing from '@/pages/Landing.vue';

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
defineProps<{
    portfolio: Portfolio | null;
    entries: Entry[];
    skills: Skill[];
    portfolios?: { id: number; slug: string; name: string; title: string; title_fa: string | null; title_en: string | null; avatar_url: string | null }[];
}>();
</script>

<template>
    <Landing v-if="!portfolio" :portfolios="portfolios ?? []" />
    <ClassicPortfolio
        v-else-if="portfolio?.theme === 'classic'"
        :portfolio="portfolio"
        :entries="entries"
        :skills="skills"
    />
    <ThemePortfolio
        v-else
        :portfolio="portfolio"
        :entries="entries"
        :skills="skills"
    />
</template>
