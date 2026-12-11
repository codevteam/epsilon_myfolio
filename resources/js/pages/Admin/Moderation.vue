<script setup lang="ts">
import { Head, router } from '@inertiajs/vue3';

type Portfolio = {
    id: number;
    name: string;
    slug: string;
    requested_slug: string | null;
    address_status: string;
    status: 'pending' | 'approved' | 'blocked';
    theme: string;
} | null;
type Member = {
    id: number;
    name: string;
    email: string;
    role: string;
    status: 'pending' | 'approved' | 'blocked';
    email_verified_at: string | null;
    created_at: string;
    portfolio: Portfolio;
};
type Event = {
    id: number;
    actor: { id: number; name: string };
    subject_type: string;
    subject_id: number;
    old_status: string | null;
    new_status: string;
    reason: string | null;
    created_at: string;
};
type Message = {
    id: number;
    sender_name: string;
    sender_email: string;
    body: string;
    created_at: string;
    portfolio: { id: number; name: string; slug: string | null };
};
const props = defineProps<{ users: Member[]; events: Event[]; messages: Message[]; currentUserId: number }>();
function updateStatus(
    kind: 'users' | 'portfolios',
    id: number,
    current: string,
) {
    const status = current === 'approved' ? 'blocked' : 'approved';
    let reason: string | null = '';
    if (status === 'blocked') {
        reason = window.prompt('Blocking reason (required):')?.trim() ?? null;
        if (!reason) return;
    } else {
        reason = window.prompt('Approval note (optional):')?.trim() ?? '';
    }
    router.put(`/dashboard/admin/${kind}/${id}/status`, { status, reason });
}
function updateRole(member: Member) {
    const role = member.role === 'platform_admin' ? 'portfolio_owner' : 'platform_admin';
    const reason = window.prompt('Role change reason (required):')?.trim();
    if (!reason || reason.length < 5) return;
    router.put(`/dashboard/admin/users/${member.id}/role`, { role, reason });
}
function reviewAddress(member: Member, status: 'approved' | 'rejected') {
    if (!member.portfolio) return;
    const reason = status === 'rejected' ? window.prompt('Reason for declining this address (required):')?.trim() : '';
    if (status === 'rejected' && (!reason || reason.length < 5)) return;
    router.put(`/dashboard/admin/portfolios/${member.portfolio.id}/address-status`, { status, reason });
}
function shortType(type: string) {
    return type.split('\\').pop() === 'User' ? 'Account' : 'Resume';
}
</script>

<template>
    <Head title="User moderation — Myfolio" />
    <main class="moderation" dir="auto">
        <header class="moderation-header">
            <a class="moderation-brand" href="/dashboard">myfolio<span>.</span></a>
            <div>
                <p>PLATFORM ADMINISTRATION</p>
                <h1>Accounts & resumes</h1>
                <span>One CMS for customer workspaces and platform review.</span>
            </div>
            <a class="moderation-back" href="/dashboard">← Portfolio CMS</a>
        </header>

        <section class="moderation-summary">
            <article><strong>{{ props.users.length }}</strong><span>Accounts</span></article>
            <article><strong>{{ props.users.filter((user) => user.status === 'pending').length }}</strong><span>Awaiting account review</span></article>
            <article><strong>{{ props.users.filter((user) => user.portfolio?.status === 'pending').length }}</strong><span>Awaiting resume review</span></article>
        </section>

        <section class="moderation-panel">
            <div class="moderation-title"><div><p>MEMBERS</p><h2>Customer accounts</h2></div><span>Approve email verification and platform review separately.</span></div>
            <div class="moderation-table-wrap">
                <table>
                    <thead><tr><th>Member</th><th>Email</th><th>Email verification</th><th>Account</th><th>Resume</th><th>Actions</th></tr></thead>
                    <tbody>
                        <tr v-for="member in props.users" :key="member.id">
                            <td><strong>{{ member.name }}</strong><small>#{{ member.id }} · {{ member.role }}</small></td>
                            <td>{{ member.email }}</td>
                            <td><span :class="['status-chip', member.email_verified_at ? 'approved' : 'pending']">{{ member.email_verified_at ? 'Verified' : 'Unverified' }}</span></td>
                            <td><span :class="['status-chip', member.status]">{{ member.status }}</span></td>
                            <td><span v-if="member.portfolio" :class="['status-chip', member.portfolio.status]">{{ member.portfolio.status }}</span><span v-else>Not created</span></td>
                            <td class="moderation-actions">
                                <button v-if="member.role !== 'platform_admin'" class="action-approve" @click="updateStatus('users', member.id, member.status)">{{ member.status === 'approved' ? 'Block account' : 'Approve account' }}</button>
                                <button v-if="member.id !== currentUserId" class="action-role" @click="updateRole(member)">{{ member.role === 'platform_admin' ? 'Remove admin role' : 'Grant admin role' }}</button>
                                <button v-if="member.portfolio" :class="member.portfolio.status === 'approved' ? 'action-block' : 'action-approve'" @click="updateStatus('portfolios', member.portfolio.id, member.portfolio.status)">{{ member.portfolio.status === 'approved' ? 'Block resume' : 'Approve resume' }}</button>
                                <template v-if="member.portfolio?.requested_slug">
                                    <span class="address-request">/{{ member.portfolio.requested_slug }} · address</span>
                                    <button class="action-approve" @click="reviewAddress(member, 'approved')">Approve address</button>
                                    <button class="action-block" @click="reviewAddress(member, 'rejected')">Decline address</button>
                                </template>
                                <a v-if="member.portfolio?.slug" :href="`/${member.portfolio.slug}`" target="_blank">Preview ↗</a>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </section>

        <section class="moderation-panel">
            <div class="moderation-title"><div><p>OWNER INBOXES</p><h2>Recent contact messages</h2></div><span>Each message is associated with its resume owner.</span></div>
            <div v-if="props.messages.length" class="moderation-events">
                <article v-for="message in props.messages" :key="message.id">
                    <span class="event-dot"></span><div><strong>{{ message.sender_name }} · {{ message.sender_email }} → {{ message.portfolio.name }}</strong><p>{{ message.body }}</p><small>{{ new Date(message.created_at).toLocaleString() }} · <a v-if="message.portfolio.slug" :href="`/${message.portfolio.slug}`" target="_blank">Open resume ↗</a></small></div>
                </article>
            </div>
            <p v-else class="moderation-empty">No contact messages have been received.</p>
        </section>

        <section class="moderation-panel">
            <div class="moderation-title"><div><p>AUDIT TRAIL</p><h2>Recent decisions</h2></div></div>
            <div v-if="props.events.length" class="moderation-events">
                <article v-for="event in props.events" :key="event.id">
                    <span class="event-dot"></span><div><strong>{{ shortType(event.subject_type) }} #{{ event.subject_id }} · {{ event.old_status ?? 'new' }} → {{ event.new_status }}</strong><p>{{ event.reason || 'No note' }}</p><small>{{ event.actor?.name }} · {{ new Date(event.created_at).toLocaleString() }}</small></div>
                </article>
            </div>
            <p v-else class="moderation-empty">No moderation decisions have been recorded.</p>
        </section>
    </main>
</template>

<style scoped>
.moderation{min-height:100vh;padding:38px max(5vw,20px) 60px;background:#111318;color:#f5f6f8;font-family:Inter,Arial,sans-serif}.moderation-header{display:flex;align-items:center;gap:32px;max-width:1280px;margin:0 auto 34px}.moderation-brand{font-size:23px;font-weight:700;color:inherit;text-decoration:none}.moderation-brand span{color:#56c7b1}.moderation-header>div{flex:1}.moderation-header p,.moderation-title p{margin:0 0 7px;color:#70cabb;font-size:10px;letter-spacing:.14em}.moderation-header h1,.moderation-title h2{margin:0 0 6px;font-size:25px;font-weight:550}.moderation-header span,.moderation-title>span{color:#a6acb7;font-size:12px}.moderation-back{color:#a6acb7;font-size:12px}.moderation-summary{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:13px;max-width:1280px;margin:0 auto 17px}.moderation-summary article,.moderation-panel{border:1px solid #303641;background:#191d24}.moderation-summary article{display:flex;align-items:center;gap:14px;padding:17px}.moderation-summary strong{font-size:23px;color:#70cabb}.moderation-summary span{font-size:11px;color:#a6acb7}.moderation-panel{max-width:1280px;margin:0 auto 17px;padding:20px}.moderation-title{display:flex;justify-content:space-between;align-items:center;gap:20px;margin-bottom:16px}.moderation-title h2{font-size:16px}.moderation-table-wrap{overflow:auto}table{width:100%;border-collapse:collapse;font-size:11px;text-align:left}th,td{padding:12px 10px;border-top:1px solid #303641;white-space:nowrap}th{color:#a6acb7;font-weight:500}td strong,td small{display:block}td small{margin-top:5px;color:#89919f;font-size:9px}.status-chip{display:inline-block;padding:5px 8px;border:1px solid #52616a;border-radius:20px;color:#b9c3cf;font-size:9px}.status-chip.approved{border-color:#398f78;color:#70cabb}.status-chip.pending{border-color:#a17b3a;color:#e3bd6e}.status-chip.blocked{border-color:#9c5353;color:#f09292}.moderation-actions{display:flex;align-items:center;gap:7px}.moderation-actions button{padding:7px 9px;border:1px solid #398f78;background:#202630;color:#70cabb;font-size:9px;cursor:pointer}.moderation-actions button.action-block{border-color:#9c5353;color:#f09292}.moderation-actions a{color:#a6acb7;font-size:9px}.moderation-events article{display:flex;gap:12px;padding:12px 0;border-top:1px solid #303641}.event-dot{width:7px;height:7px;margin-top:5px;border-radius:50%;background:#56c7b1}.moderation-events strong{font-size:11px;font-weight:550}.moderation-events p{margin:5px 0;color:#a6acb7;font-size:10px}.moderation-events small,.moderation-empty{color:#89919f;font-size:9px}.moderation-empty{padding:18px 0}@media(max-width:760px){.moderation{padding:22px 14px 40px}.moderation-header{align-items:flex-start;gap:14px;flex-wrap:wrap}.moderation-header h1{font-size:19px}.moderation-back{width:100%}.moderation-summary{grid-template-columns:1fr}.moderation-title{align-items:flex-start;flex-direction:column}.moderation-panel{padding:14px}table{font-size:10px}}
</style>
