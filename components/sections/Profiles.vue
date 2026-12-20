<script setup lang="ts">
import { profiles } from '~/data/site'
const f = useFilters()
const q = ref('')
const verifiedOnly = ref(false)
const showShort = ref(false)
const { shortlist } = useInterests()
const profilePhotos = [
  'images/optimized/3.webp', 'images/optimized/4.webp', 'images/optimized/5.webp', 'images/optimized/6.webp',
  'images/optimized/7.webp', 'images/optimized/8.webp', 'images/optimized/9.webp', 'images/optimized/10.webp',
  'images/optimized/11.webp', 'images/optimized/12.webp', 'images/optimized/13.webp', 'images/optimized/14.webp',
  'images/optimized/15.webp', 'images/optimized/16.webp', 'images/optimized/17.webp', 'images/optimized/18.webp',
  'images/optimized/19.webp', 'images/optimized/20.webp', 'images/optimized/21.webp', 'images/optimized/22.webp',
  'images/optimized/23.webp', 'images/optimized/24.webp', 'images/optimized/25.webp', 'images/optimized/26.webp',
  'images/optimized/27.webp', 'images/optimized/28.webp', 'images/optimized/29.webp', 'images/optimized/30.webp',
  'images/optimized/chatgpt.webp',
  'images/optimized/whatsapp-57.webp',
  'images/optimized/whatsapp-58.webp',
  'images/optimized/hero-image.webp',
  'images/optimized/hero-img.webp',
  'images/optimized/quan-nguyen.webp'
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
