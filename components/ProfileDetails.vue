<script setup lang="ts">
import { computed } from 'vue'
import type { Profile } from '../data/site'
import { replaceEurope, useVisitorLocation } from '../composables/useVisitorLocation'
const props = defineProps<{ p: Profile; compact?: boolean }>()
const visitorLocation = useVisitorLocation()
const details = computed(() => [
  { label: 'Location', value: replaceEurope(props.p.location || props.p.city, visitorLocation.value.continent) },
  { label: 'Country', value: props.p.country || 'United Kingdom' },
  { label: 'Type of ad', value: props.p.adType || 'Agency' },
  { label: 'Gender', value: props.p.gender === 'Bride' ? 'Female' : 'Male' },
  { label: 'Age', value: `${props.p.age} years old` },
  { label: 'Ethnicity', value: props.p.ethnicity || 'Any other Asian background' },
  { label: 'Language', value: props.p.language || 'English' },
  { label: 'My service is for', value: props.p.serviceFor || 'Men' }
])
</script>

<template>
  <dl :class="['profile-details', { compact }]">
    <div v-for="detail in details" :key="detail.label">
      <dt>{{ detail.label }}</dt>
      <dd>{{ detail.value }}</dd>
    </div>
  </dl>
</template>

<style scoped>
.profile-details{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px 8px;margin:0}
.profile-details div{padding:6px 8px;background:rgba(255,255,255,.035);border:1px solid var(--line);border-radius:8px}
dt{color:var(--muted);font-size:.68rem;text-transform:uppercase;letter-spacing:.08em}
dd{margin:3px 0 0;color:var(--text);font-size:.82rem;line-height:1.35}
.compact{grid-template-columns:1fr;gap:5px}
.compact div{padding:5px 7px;border-radius:7px}
.compact dt{font-size:.55rem}
.compact dd{font-size:.68rem}
</style>
