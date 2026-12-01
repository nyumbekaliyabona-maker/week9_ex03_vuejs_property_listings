<script setup>
defineProps({
  tier: {
    type: Object,
    required: true
  },
  isFavourite: {
    type: Boolean,
    default: false
  }
})

const emit = defineEmits(['toggle-favourite'])
</script>

<template>
  <article class="tier-card" :class="{ 'tier-card--featured': tier.featured }">
    <div class="card-top">
      <span v-if="tier.featured" class="badge">Featured Tier</span>
      <h2>{{ tier.name }}</h2>
      <p class="price">{{ tier.price }}</p>
      <p class="tagline">{{ tier.tagline }}</p>
    </div>

    <p class="tier-description">{{ tier.description }}</p>

    <ul class="perks">
      <li v-for="perk in tier.perks" :key="perk">{{ perk }}</li>
    </ul>

    <button
      type="button"
      class="fav-btn"
      :class="{ 'fav-btn--active': isFavourite }"
      @click="emit('toggle-favourite', tier.id)"
    >
      {{ isFavourite ? 'Saved to Favourites' : 'Add to Favourites' }}
    </button>
  </article>
</template>

<style scoped>
.tier-card {
  background: #ffffff;
  color: #111827;
  border: 1px solid #e5e7eb;
  border-radius: 14px;
  padding: 1.5rem;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 1rem;
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.06);
}

.tier-card--featured {
  border: 2px solid #d97706;
  background: #fffbeb;
}

.badge {
  display: inline-block;
  background: #d97706;
  color: #ffffff;
  font-size: 0.78rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  padding: 0.25rem 0.65rem;
  border-radius: 999px;
  margin-bottom: 0.6rem;
}

h2 {
  margin: 0 0 0.35rem;
  font-size: 1.35rem;
}

.price {
  margin: 0 0 0.25rem;
  font-size: 1.6rem;
  font-weight: 800;
  color: #b45309;
}

.tagline {
  margin: 0;
  font-size: 0.9rem;
  color: #4b5563;
}

.tier-description {
  margin: 0;
  color: #374151;
  line-height: 1.5;
}

.perks {
  margin: 0;
  padding-left: 1.2rem;
  color: #1f2937;
  display: grid;
  gap: 0.4rem;
}

.fav-btn {
  width: 100%;
  padding: 0.75rem 1rem;
  border: 1px solid #d97706;
  border-radius: 8px;
  background: transparent;
  color: #b45309;
  font-weight: 700;
  cursor: pointer;
}

.fav-btn--active {
  background: #d97706;
  color: #ffffff;
}
</style>