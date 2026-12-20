<script setup lang="ts">
import { profiles } from '~/data/site'
const f = useFilters()
const q = ref('')
const verifiedOnly = ref(false)
const showShort = ref(false)
const { shortlist } = useInterests()
const profilePhotos = [
  '/images/3.jpeg', '/images/4.jpeg', '/images/5.jpeg', '/images/6.jpeg',
  '/images/7.jpeg', '/images/8.jpeg', '/images/9.jpeg', '/images/10.jpeg',
  '/images/11.jpeg', '/images/12.jpeg', '/images/13.jpeg', '/images/14.jpeg',
  '/images/15.jpeg', '/images/16.jpeg', '/images/17.jpeg', '/images/18.jpeg',
  '/images/19.jpeg', '/images/20.jpeg', '/images/21.jpeg', '/images/22.jpeg',
  '/images/23.jpeg', '/images/24.jpeg', '/images/25.jpeg', '/images/26.jpeg',
  '/images/27.jpeg', '/images/28.jpeg', '/images/29.jpeg', '/images/30.jpeg',
  '/images/ChatGPT%20Image%20Jul%2025%2C%202026%2C%2012_02_08%20AM.png',
  '/images/WhatsApp%20Image%202026-07-24%20at%209.30.57%20PM.jpeg',
  '/images/WhatsApp%20Image%202026-07-24%20at%209.30.58%20PM.jpeg',
  '/images/heroImage.jpg',
  '/images/heroImg.jpg',
  '/images/quan-nguyen-g7Ftdte1SVQ-unsplash.jpg'
]
const profilesWithPhotos = profilePhotos.map((photo, i) => {
  const p = profiles[i % profiles.length]
  return { ...p, id: `${p.id}-${i + 1}`, photo }
})
const results = computed(() => profilesWithPhotos.filter(p =>
  p.gender === f.value.look && p.age >= f.value.min && p.age <= f.value.max &&
  (!f.value.religion || p.religion === f.value.religion) && (!f.value.city || p.city === f.value.city) &&
  (!verifiedOnly.value || p.verified) && (!showShort.value || shortlist.value.includes(p.id)) &&
  (p.name + p.profession + p.community + p.id).toLowerCase().includes(q.value.toLowerCase())))
const reset = () => { f.value = { look: f.value.look, min: 18, max: 57, religion: '', city: '' }; q.value = ''; verifiedOnly.value = false; showShort.value = false }
</script>
<template>
  <section id="profiles" class="sec">
    <div class="head" v-reveal><h2 class="title">Coco's Premium Call Girl in Rishikesh</h2></div>
    <div class="container">
      <!-- <SearchBox /> -->
      <!-- <div class="tools">
        <input v-model="q" placeholder="Search by name, ID, profession, community…" class="search" />
        <label class="tg"><input v-model="verifiedOnly" type="checkbox" /> Verified only</label>
        <label class="tg"><input v-model="showShort" type="checkbox" /> My shortlist ({{ shortlist.length }})</label>
        <span class="muted count">{{ results.length }} {{ f.look === 'Bride' ? 'bride' : 'groom' }}{{ results.length === 1 ? '' : 's' }}</span>
      </div> -->
      <ProfileGrid :items="results" />
      <div class="center">
        <button v-if="!results.length" class="btn btn-ghost" @click="reset">Clear filters</button>
      </div>
    </div>
  </section>
</template>
<style scoped>
.head{text-align:center}
.head .title{font-size:clamp(3rem,7vw,5rem)}
.tools{display:flex;flex-wrap:wrap;gap:18px;align-items:center;margin:28px 0}
.search{flex:1;min-width:240px;background:var(--bg2);border:1px solid var(--line);color:var(--text);border-radius:999px;padding:.65rem 1.2rem;outline:none}
.search:focus{border-color:var(--gold)}
.tg{display:flex;gap:6px;align-items:center;color:var(--muted);cursor:pointer}
.count{margin-left:auto}
.center{text-align:center;margin-top:36px}
</style>
