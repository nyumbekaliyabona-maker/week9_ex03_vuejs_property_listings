<template>
  <main class="page-container">
    <PropertyHeader
      brand-name="Homes & Beyond"
      :total-count="filteredProperties.length"
      :bookmarked-count="bookmarkedCount"
    />

    <SearchSortBar
      v-model:search-query="searchQuery"
      v-model:sort-order="sortOrder"
    />

    <section v-if="filteredProperties.length > 0" class="listings-grid">
      <PropertyCard
        v-for="property in filteredProperties"
        :key="property.id"
        :property="property"
        @toggle-bookmark="handleToggleBookmark"
      />
    </section>

    <p v-else class="empty-state">
      No properties match "{{ searchQuery }}". Try another area or property type.
    </p>
  </main>
</template>

<script>
import { propertiesData } from "./data/properties.js";
import PropertyHeader from "./components/PropertyHeader.vue";
import SearchSortBar from "./components/SearchSortBar.vue";
import PropertyCard from "./components/PropertyCard.vue";

export default {
  name: "App",
  components: {
    PropertyHeader,
    SearchSortBar,
    PropertyCard
  },
  data() {
    return {
      properties: propertiesData,
      searchQuery: "",
      sortOrder: "default"
    };
  },
  computed: {
    filteredProperties() {
      const query = this.searchQuery.trim().toLowerCase();

      const matching = this.properties.filter((item) => {
        if (!query) return true;
        const matchesTitle = item.title.toLowerCase().includes(query);
        const matchesLocation = item.location.toLowerCase().includes(query);
        return matchesTitle || matchesLocation;
      });

      const sorted = [...matching];
      if (this.sortOrder === "price-asc") {
        sorted.sort((a, b) => a.price - b.price);
      } else if (this.sortOrder === "price-desc") {
        sorted.sort((a, b) => b.price - a.price);
      }

      return sorted;
    },
    bookmarkedCount() {
      return this.properties.filter((item) => item.bookmarked).length;
    }
  },
  methods: {
    handleToggleBookmark(propertyId) {
      const target = this.properties.find((item) => item.id === propertyId);
      if (target) {
        target.bookmarked = !target.bookmarked;
      }
    }
  }
};
</script>

<style>
* {
  box-sizing: border-box;
}

body {
  margin: 0;
  font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
  background-color: #f4f6f9;
  color: #1e293b;
}

.page-container {
  max-width: 1140px;
  margin: 0 auto;
  padding: 28px 18px 56px;
}

.site-header {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 14px;
  margin-bottom: 22px;
  padding-bottom: 14px;
  border-bottom: 1px solid #e2e8f0;
}

.site-header h1 {
  margin: 0;
  font-size: 2rem;
  letter-spacing: -0.02em;
}

.tagline {
  margin: 4px 0 0;
  color: #475569;
  font-size: 0.95rem;
}

.stats {
  display: flex;
  gap: 18px;
  background: #ffffff;
  padding: 10px 16px;
  border-radius: 8px;
  border: 1px solid #e2e8f0;
  font-size: 0.92rem;
}

.controls-bar {
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 14px;
  margin-bottom: 24px;
  padding: 16px;
  background: #ffffff;
  border-radius: 10px;
  border: 1px solid #e2e8f0;
  box-shadow: 0 1px 3px rgba(15, 23, 42, 0.05);
}

.search-group,
.sort-group {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.controls-bar label {
  font-size: 0.85rem;
  font-weight: 600;
  color: #334155;
}

.controls-bar input,
.controls-bar select {
  padding: 10px 12px;
  border: 1px solid #cbd5e1;
  border-radius: 7px;
  font-size: 0.95rem;
  background: #ffffff;
  color: #0f172a;
}

.controls-bar input:focus,
.controls-bar select:focus {
  outline: 2px solid #2563eb;
  outline-offset: 1px;
  border-color: #2563eb;
}

.listings-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(290px, 1fr));
  gap: 20px;
}

.property-card {
  background: #ffffff;
  border-radius: 10px;
  overflow: hidden;
  border: 1px solid #e2e8f0;
  box-shadow: 0 2px 8px rgba(15, 23, 42, 0.06);
  display: flex;
  flex-direction: column;
}

.property-card.unavailable {
  opacity: 0.85;
}

.image-wrapper {
  position: relative;
  height: 190px;
  background: #e2e8f0;
  display: flex;
  align-items: center;
  justify-content: center;
}

.image-wrapper img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.status-badge {
  position: absolute;
  top: 10px;
  right: 10px;
  background: #dc2626;
  color: #ffffff;
  font-size: 0.76rem;
  font-weight: 700;
  padding: 4px 10px;
  border-radius: 999px;
}

.card-body {
  padding: 15px 16px 18px;
  display: flex;
  flex-direction: column;
  gap: 6px;
  flex: 1;
}

.card-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
}

.property-type {
  font-size: 0.78rem;
  font-weight: 700;
  color: #2563eb;
  text-transform: uppercase;
  letter-spacing: 0.04em;
}

.bookmark-btn {
  padding: 5px 11px;
  border: 1px solid #cbd5e1;
  background: #f8fafc;
  color: #0f172a;
  border-radius: 6px;
  cursor: pointer;
  font-size: 0.82rem;
  font-weight: 600;
}

.bookmark-btn:hover {
  background: #eff6ff;
  border-color: #93c5fd;
}

.card-body h2 {
  margin: 4px 0 0;
  font-size: 1.12rem;
  line-height: 1.3;
}

.location {
  margin: 0;
  color: #475569;
  font-size: 0.9rem;
}

.price {
  margin: auto 0 0;
  padding-top: 10px;
  font-weight: 700;
  font-size: 1.08rem;
  color: #0f172a;
}

.price span {
  font-weight: 400;
  color: #64748b;
  font-size: 0.88rem;
}

.empty-state {
  text-align: center;
  padding: 36px 16px;
  background: #ffffff;
  border-radius: 10px;
  border: 1px solid #e2e8f0;
  color: #475569;
}

@media (max-width: 640px) {
  .controls-bar {
    grid-template-columns: 1fr;
  }
}
</style>