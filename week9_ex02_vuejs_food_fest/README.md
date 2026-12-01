# Cape Town Food Fest

A single-page Vue.js landing application showcasing ticket tiers for the **Cape Town Food Fest** (**Bronze Pass**, **Silver Tasting Pass**, and **Gold Chef VIP Pass**), complete with a featured tier highlight and an interactive favourites counter.

## Preview

![Cape Town Food Fest Landing Page](./screenshot.png)

## Features

* **Header Summary (`FestivalHeader.vue`):** Displays the event title, description, featured pass badge, and live favourites count via props.
* **Ticket Tier Cards (`TicketTierCard.vue`):** Reusable card component displaying pass pricing, descriptions, and perks, highlighting the featured tier and emitting favourite toggle events (`toggle-favourite`).
* **Tier Data Module (`src/data/ticketTiers.js`):** Centralises ticket tier objects (`bronze`, `silver`, and `gold`) imported into `src/App.vue`.

## Project Structure

```text
week9_ex02_vuejs_food_fest/
├── src/
│   ├── components/
│   │   ├── FestivalHeader.vue
│   │   └── TicketTierCard.vue
│   ├── data/
│   │   └── ticketTiers.js
│   └── App.vue
├── screenshot.png
├── package.json
└── README.md