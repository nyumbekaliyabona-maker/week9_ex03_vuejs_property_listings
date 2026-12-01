<script setup>
defineProps({
  title: {
    type: String,
    required: true
  },
  description: {
    type: String,
    required: true
  },
  featuredTierName: {
    type: String,
    default: 'Silver Tasting Pass'
  },
  favouritesCount: {
    type: Number,
    required: true
  }
})
</script>

<template>
  <header class="festival-header">
    <div class="header-top">
      <div>
        <p class="eyebrow">Cape Town • V&amp;A Waterfront &amp; Green Point</p>
        <h1>{{ title }}</h1>
        <p class="description">{{ description }}</p>
      </div>
      <div class="status-pills">
        <span class="pill featured-pill">Featured: {{ featuredTierName }}</span>
        <span class="pill fav-pill">Favourites: {{ favouritesCount }}</span>
      </div>
    </div>
  </header>
</template>

<style scoped>
.festival-header {
  background: #1f2933;
  color: #f9fafb;
  padding: 2rem;
  border-radius: 14px;
  margin-bottom: 2rem;
}

.header-top {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 1.25rem;
  align-items: flex-start;
}

.eyebrow {
  font-size: 0.85rem;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: #fbbf24;
  margin: 0 0 0.4rem;
}

h1 {
  margin: 0 0 0.5rem;
  font-size: 2rem;
}

.description {
  margin: 0;
  color: #d1d5db;
  max-width: 62ch;
  line-height: 1.5;
}

.status-pills {
  display: flex;
  flex-wrap: wrap;
  gap: 0.6rem;
}

.pill {
  padding: 0.45rem 0.85rem;
  border-radius: 999px;
  font-size: 0.9rem;
  font-weight: 600;
}

.featured-pill {
  background: #f59e0b;
  color: #111827;
}

.fav-pill {
  background: #374151;
  color: #f9fafb;
}
</style>