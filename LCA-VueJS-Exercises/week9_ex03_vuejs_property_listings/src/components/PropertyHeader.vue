<template>
  <header class="site-header">
    <div>
      <h1>{{ brandName }}</h1>
      <p class="tagline">Short-term rentals across Cape Town</p>
    </div>
    <div class="stats">
      <span>Total Listings: <strong>{{ totalCount }}</strong></span>
      <span>Bookmarked: <strong>{{ bookmarkedCount }}</strong></span>
    </div>
  </header>
</template>

<script>
export default {
  name: "PropertyHeader",
  props: {
    brandName: {
      type: String,
      required: true
    },
    totalCount: {
      type: Number,
      required: true
    },
    bookmarkedCount: {
      type: Number,
      required: true
    }
  }
};
</script>