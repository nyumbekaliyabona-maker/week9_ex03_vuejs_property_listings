<template>
  <article class="property-card" :class="{ unavailable: !property.available }">
    <div class="image-wrapper">
      <img :src="property.image" :alt="property.title" />
      <span v-if="!property.available" class="status-badge">Not Available</span>
    </div>

    <div class="card-body">
      <div class="card-top">
        <span class="property-type">{{ property.type }}</span>
        <button
          type="button"
          class="bookmark-btn"
          :aria-pressed="property.bookmarked"
          @click="$emit('toggle-bookmark', property.id)"
        >
          {{ property.bookmarked ? "Saved" : "Bookmark" }}
        </button>
      </div>

      <h2>{{ property.title }}</h2>
      <p class="location">{{ property.location }}</p>
      <p class="price">R{{ property.price.toLocaleString() }} <span>/ night</span></p>
    </div>
  </article>
</template>

<script>
export default {
  name: "PropertyCard",
  props: {
    property: {
      type: Object,
      required: true
    }
  },
  emits: ["toggle-bookmark"]
};
</script>