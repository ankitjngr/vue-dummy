<script setup lang="ts">
import { profileCatalog } from '~/data/profileCatalog'

const route = useRoute()
const profile = computed(() => profileCatalog.find(p => p.id === String(route.params.id)))
const similarProfiles = computed(() => {
  if (!profile.value) return []
  return profileCatalog
    .filter(p => p.id !== profile.value?.id && p.gender === profile.value?.gender)
    .slice(0, 6)
})
const whatsappLink = computed(() => {
  if (!profile.value) return ''
  const phone = useRuntimeConfig().public.phone.replace(/\D/g, '')
  const message = `Hi, I am interested in ${profile.value.name}.`
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`
})

useSeoMeta({
  title: computed(() => profile.value ? `${profile.value.name} — Profile` : 'Profile'),
  description: computed(() => profile.value?.about || 'View profile details.')
})
</script>

<template>
  <section class="profile-page">
    <div v-if="profile" class="container">
      <NuxtLink to="/#profiles" class="back">← Back to profiles</NuxtLink>

      <article class="profile-detail">
        <div class="photo"><Avatar :p="profile" size="lg" /></div>
        <div class="details">
          <span v-if="profile.verified" class="badge">✔ Verified profile</span>
          <h1>{{ profile.name }}</h1>
          <p class="subtitle">{{ profile.profession }} · {{ profile.city }}</p>
          <ProfileDetails :p="profile" />
          <p class="about">{{ profile.about }}</p>
          <a :href="whatsappLink" target="_blank" rel="noopener" class="btn whatsapp">💬 WhatsApp</a>
        </div>
      </article>

      <section class="similar">
        <h2>Similar profiles</h2>
        <div class="similar-grid">
          <NuxtLink v-for="item in similarProfiles" :key="item.id" :to="`/profile/${item.id}`" class="similar-card">
            <Avatar :p="item" />
            <div>
              <h3>{{ item.name }}</h3>
              <p>{{ item.profession }}</p>
            </div>
          </NuxtLink>
        </div>
      </section>
    </div>

    <div v-else class="container not-found">
      <h1>Profile not found</h1>
      <NuxtLink to="/#profiles" class="btn btn-gold">Browse profiles</NuxtLink>
    </div>
  </section>
</template>

<style scoped>
.profile-page{padding:112px 0 80px}
.container{width:min(1100px,calc(100% - 32px));margin-inline:auto}
.back{display:inline-flex;align-items:center;margin-bottom:24px;padding:.55rem .9rem;border:1px solid var(--line);border-radius:999px;color:var(--gold2);background:var(--card)}
.profile-detail{display:grid;grid-template-columns:minmax(0,3fr) minmax(0,2fr);gap:32px;align-items:center;padding:26px;background:var(--card);border:1px solid var(--line);border-radius:24px}
.photo{overflow:hidden;border-radius:18px;border:1px solid var(--line)}
.photo :deep(.av){width:100%;height:auto;aspect-ratio:auto}
.photo :deep(.av img){position:static;width:100%;height:auto;object-fit:contain}
.details{min-width:0}
.badge{display:inline-block;padding:.35rem .7rem;border-radius:999px;background:#1f8f4e;color:#fff;font-size:.78rem}
h1{font-size:clamp(2.5rem,6vw,4.5rem);line-height:1.05;margin:.55rem 0}
.subtitle{color:var(--gold2);font-size:1.1rem}
.about{color:var(--muted);line-height:1.8;margin:24px 0}
.whatsapp{display:inline-flex;background:linear-gradient(135deg,#20b55a,#25d366);color:#fff;border-radius:999px}
.similar{margin-top:52px}
.similar h2{font-size:2.2rem;margin-bottom:20px}
.similar-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px}
.similar-card{display:grid;grid-template-columns:92px minmax(0,1fr);gap:14px;align-items:center;padding:10px;background:var(--card);border:1px solid var(--line);border-radius:14px;color:var(--text);text-decoration:none;transition:.2s}
.similar-card:hover{border-color:var(--gold);transform:translateY(-2px)}
.similar-card :deep(.av){width:92px;height:122px;border-radius:10px}
.similar-card h3{font-size:1.15rem}
.similar-card p{color:var(--muted);font-size:.76rem;line-height:1.4;margin-top:5px}
.not-found{text-align:center;padding:80px 0}
.not-found h1{margin-bottom:24px}
@media(max-width:820px){
  .profile-detail{grid-template-columns:1fr;padding:16px}
  .similar-grid{grid-template-columns:repeat(2,minmax(0,1fr))}
}
@media(max-width:560px){
  .profile-page{padding-top:96px}
  .similar-grid{grid-template-columns:1fr}
  .similar-card{grid-template-columns:82px minmax(0,1fr)}
  .similar-card :deep(.av){width:82px;height:110px}
}
</style>
