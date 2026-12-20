<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'

const stories = [
  { c: 'Neha & Karan', city: 'Dehradun', y: 2025, q: 'Our parents connected first, then we talked for months. The privacy settings made us both comfortable.', image: '/images/3.jpeg' },
  { c: 'Fatima & Sameer', city: 'Lucknow', y: 2024, q: 'We loved that every profile was verified. Married within a year of matching!', image: '/images/4.jpeg' },
  { c: 'Pooja & Rohit', city: 'Rishikesh', y: 2025, q: 'Found someone from my own hometown who shared my values. Grateful to the team.', image: '/images/5.jpeg' },
  { c: 'Anjali & David', city: 'Bengaluru', y: 2024, q: 'Different backgrounds, same dreams. The search filters helped us find each other.', image: '/images/6.jpeg' },
  { c: 'Simran & Harjeet', city: 'Chandigarh', y: 2023, q: 'Relationship manager guided our families at every step. Thank you!', image: '/images/7.jpeg' },
  { c: 'Divya & Manish', city: 'Jaipur', y: 2025, q: 'Sent one interest, it was accepted the same day — and the rest is history.', image: '/images/8.jpeg' }
]

const activeSlide = ref(0)
let timer: ReturnType<typeof setInterval> | undefined

const showSlide = (index: number) => {
  activeSlide.value = (index + stories.length) % stories.length
}

const nextSlide = () => showSlide(activeSlide.value + 1)
const previousSlide = () => showSlide(activeSlide.value - 1)

const startCarousel = () => {
  if (timer) clearInterval(timer)
  timer = setInterval(nextSlide, 5000)
}

const stopCarousel = () => {
  if (timer) clearInterval(timer)
  timer = undefined
}

const goToSlide = (index: number) => {
  showSlide(index)
  startCarousel()
}

onMounted(startCarousel)
onUnmounted(stopCarousel)
</script>
<template>
  <section id="stories" class="stories" @mouseenter="stopCarousel" @mouseleave="startCarousel">
    <div class="carousel" aria-label="Success stories carousel">
      <article
        v-for="(story, index) in stories"
        :key="story.c"
        class="slide"
        :class="{ active: activeSlide === index }"
        :aria-hidden="activeSlide !== index"
      >
        <img :src="story.image" alt="" :loading="index === 0 ? 'eager' : 'lazy'" />
        <div class="story-card" :aria-live="activeSlide === index ? 'polite' : 'off'">
          <span class="ring">💍</span>
          <h3>{{ story.c }}</h3>
          <p class="meta">{{ story.city }} · Married {{ story.y }}</p>
          <p class="quote">“{{ story.q }}”</p>
        </div>
      </article>

      <div class="head">
        <p class="eyebrow">Success stories</p>
        <h2 class="title">Couples who found each other here</h2>
        <p>Shared with permission from our members.</p>
      </div>

      <button class="nav previous" type="button" aria-label="Previous story" @click="previousSlide">‹</button>
      <button class="nav next" type="button" aria-label="Next story" @click="nextSlide">›</button>

      <div class="dots" aria-label="Choose a story">
        <button
          v-for="(story, index) in stories"
          :key="story.c"
          type="button"
          :class="{ active: activeSlide === index }"
          :aria-label="`Show story ${index + 1}`"
          :aria-current="activeSlide === index ? 'true' : undefined"
          @click="goToSlide(index)"
        />
      </div>
    </div>
  </section>
</template>
<style scoped>
.stories{min-height:100svh;position:relative;overflow:hidden;background:#140a0e}
.carousel{position:relative;min-height:100svh}
.slide{position:absolute;inset:0;opacity:0;visibility:hidden;transition:opacity .8s ease,visibility .8s;pointer-events:none}
.slide.active{opacity:1;visibility:visible;z-index:1;pointer-events:auto}
.slide img{width:100%;height:100svh;object-fit:cover}
.slide::after{content:'';position:absolute;inset:0;background:linear-gradient(to bottom,rgba(20,10,14,.72),rgba(20,10,14,.18) 45%,rgba(20,10,14,.92))}
.head{position:absolute;z-index:3;top:clamp(48px,8vh,90px);left:50%;transform:translateX(-50%);width:min(760px,92%);text-align:center;text-shadow:0 2px 20px #000}
.head p:last-child{color:#ddd8e0}
.story-card{position:absolute;z-index:2;left:clamp(24px,7vw,96px);bottom:clamp(90px,10vh,120px);width:min(560px,calc(100% - 48px));padding:28px 32px;background:rgba(38,21,28,.92);border:1px solid rgba(224,180,92,.55);border-radius:var(--radius);box-shadow:0 20px 60px rgba(0,0,0,.35)}
.ring{position:absolute;top:-22px;right:24px;width:44px;height:44px;border-radius:50%;background:var(--gold);display:grid;place-items:center;font-size:1.3rem}
.story-card h3{font-size:clamp(1.5rem,3vw,2.2rem);margin-bottom:6px}
.meta{color:var(--gold2);font-size:.85rem;margin-bottom:14px}
.quote{font-size:clamp(1rem,1.8vw,1.25rem);font-style:italic;line-height:1.7}
.nav{position:absolute;z-index:4;top:50%;transform:translateY(-50%);width:52px;height:52px;border:1px solid rgba(255,255,255,.35);border-radius:50%;background:rgba(20,10,14,.55);color:#fff;font-size:2.2rem;line-height:1;cursor:pointer;transition:.25s}
.nav:hover{background:var(--gold);color:#140a0e;border-color:var(--gold)}
.previous{left:24px}.next{right:24px}
.dots{position:absolute;z-index:4;bottom:34px;left:50%;transform:translateX(-50%);display:flex;gap:10px}
.dots button{width:10px;height:10px;padding:0;border:0;border-radius:50%;background:rgba(255,255,255,.55);cursor:pointer;transition:.25s}
.dots button.active{width:32px;border-radius:999px;background:var(--gold)}
@media(max-width:700px){
  .head{top:32px}
  .head .title{font-size:clamp(1.7rem,8vw,2.4rem)}
  .story-card{left:24px;bottom:92px;width:calc(100% - 48px);padding:24px}
  .nav{top:auto;bottom:28px;transform:none;width:44px;height:44px;font-size:1.8rem}
  .previous{left:24px}.next{right:24px}
  .dots{bottom:42px}
}
</style>
