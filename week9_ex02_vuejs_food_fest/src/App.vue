<script setup>
import { computed, ref } from 'vue'
import { ticketTiers } from './data/ticketTiers.js'
import FestivalHeader from './components/FestivalHeader.vue'
import TicketTierCard from './components/TicketTierCard.vue'

const favouriteIds = ref([])

const featuredTierName = computed(() => {
  const featured = ticketTiers.find((tier) => tier.featured)
  return featured ? featured.name : 'Bronze Pass'
})

function toggleFavourite(tierId) {
  if (favouriteIds.value.includes(tierId)) {
    favouriteIds.value = favouriteIds.value.filter((id) => id !== tierId)
  } else {
    favouriteIds.value = [...favouriteIds.value, tierId]
  }
}
</script>

<template>
  <main class="page">
    <FestivalHeader
      title="Cape Town Food Fest"
      description="Celebrate local flavours, street food pioneers, Cape wine pairings, and live culinary demos."
      :featured-tier-name="featuredTierName"
      :favourites-count="favouriteIds.length"
    />

    <section class="tiers-grid" aria-label="Ticket Tiers">
      <TicketTierCard
        v-for="tier in ticketTiers"
        :key="tier.id"
        :tier="tier"
        :is-favourite="favouriteIds.includes(tier.id)"
        @toggle-favourite="toggleFavourite"
      />
    </section>
  </main>
</template>

<style scoped>
.page {
  max-width: 1120px;
  margin: 0 auto;
  padding: 2rem 1.25rem 3.5rem;
  font-family: system-ui, -apple-system, sans-serif;
}

.tiers-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(270px, 1fr));
  gap: 1.5rem;
}
</style>
