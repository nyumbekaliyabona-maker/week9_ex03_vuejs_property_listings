<template>
  <section class="controls-bar" aria-label="Search and sort properties">
    <div class="search-group">
      <label for="property-search">Search by title or location</label>
      <input
        id="property-search"
        type="text"
        :value="searchQuery"
        @input="$emit('update:searchQuery', $event.target.value)"
        placeholder="e.g. Camps Bay, Studio, Waterfront..."
      />
    </div>

    <div class="sort-group">
      <label for="price-sort">Sort by price</label>
      <select
        id="price-sort"
        :value="sortOrder"
        @change="$emit('update:sortOrder', $event.target.value)"
      >
        <option value="default">Featured (Default)</option>
        <option value="price-asc">Price: Low to High</option>
        <option value="price-desc">Price: High to Low</option>
      </select>
    </div>
  </section>
</template>

<script>
export default {
  name: "SearchSortBar",
  props: {
    searchQuery: {
      type: String,
      required: true
    },
    sortOrder: {
      type: String,
      required: true
    }
  },
  emits: ["update:searchQuery", "update:sortOrder"]
};
</script>