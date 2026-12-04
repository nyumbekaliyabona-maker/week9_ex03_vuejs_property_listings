# FlexZone Fitness — Class Schedule Manager

A single-page [Vue 3](https://vuejs.org/) and [Vite](https://vite.dev/) prototype built for **FlexZone Fitness** staff to create, validate, view, and remove fitness class sessions locally in the browser.

## Overview

FlexZone Fitness offers group sessions such as yoga, pilates, strength training, and spinning. This prototype digitizes manual schedule management by letting staff add sessions with class name, coach, date, time, and capacity, view a live total session count, handle empty states cleanly, and delete cancelled sessions without requiring a backend database.

## Features

- Add new sessions using a form bound with `v-model`
- Client-side validation using Vue reactivity (no external validation libraries)
- Real-time schedule list rendered with `v-for` and session removal via **Delete**
- Conditional empty-state message (`No sessions scheduled`) with `v-if` / `v-else`
- Computed total session count that updates automatically
- Responsive layout for mobile and desktop screens

## Installation and Setup

1. Navigate to the project folder:
   ```bash
   cd week9_ex04_vuejs_fitness_scheduler
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the local development server:
   ```bash
   npm run dev
   ```
4. Open the local URL shown in your terminal in your browser. To create a production build, run:
   ```bash
   npm run build
   ```

## Interface Screenshot

![FlexZone Fitness Schedule Manager Interface](screenshot.png)