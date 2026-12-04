<script setup>
import { ref, reactive, computed } from 'vue'

const sessions = ref([])
const errorMessage = ref('')

const newSession = reactive({
  name: '',
  coach: '',
  date: '',
  time: '',
  capacity: ''
})

const totalSessions = computed(() => sessions.value.length)

function resetForm() {
  newSession.name = ''
  newSession.coach = ''
  newSession.date = ''
  newSession.time = ''
  newSession.capacity = ''
}

function addSession() {
  const cleanName = newSession.name.trim()
  const cleanCoach = newSession.coach.trim()
  const parsedCapacity = Number(newSession.capacity)

  if (!cleanName || !cleanCoach || !newSession.date || !newSession.time) {
    errorMessage.value = 'Please fill in the class name, coach, date, and time.'
    return
  }

  if (!Number.isFinite(parsedCapacity) || parsedCapacity < 1) {
    errorMessage.value = 'Capacity must be at least 1 participant.'
    return
  }

  errorMessage.value = ''

  sessions.value.push({
    id: Date.now(),
    name: cleanName,
    coach: cleanCoach,
    date: newSession.date,
    time: newSession.time,
    capacity: parsedCapacity
  })

  resetForm()
}

function deleteSession(sessionId) {
  sessions.value = sessions.value.filter((session) => session.id !== sessionId)
}
</script>

<template>
  <main class="container">
    <header class="header">
      <h1>FlexZone Fitness</h1>
      <p class="count">Total Scheduled Sessions: <strong>{{ totalSessions }}</strong></p>
    </header>

    <form class="session-form" @submit.prevent="addSession">
      <input
        type="text"
        placeholder="Class name (e.g., Yoga)"
        v-model="newSession.name"
      />
      <input
        type="text"
        placeholder="Coach name"
        v-model="newSession.coach"
      />
      <input
        type="date"
        v-model="newSession.date"
      />
      <input
        type="time"
        v-model="newSession.time"
      />
      <input
        type="number"
        min="1"
        placeholder="Capacity"
        v-model.number="newSession.capacity"
      />
      <button type="submit">Add Session</button>
    </form>

    <p v-if="errorMessage" class="error" role="alert">{{ errorMessage }}</p>

    <section class="schedule">
      <p v-if="sessions.length === 0" class="empty-state">No sessions scheduled</p>

      <ul v-else class="session-list">
        <li v-for="session in sessions" :key="session.id" class="session-card">
          <div class="session-info">
            <strong>{{ session.name }}</strong>
            <span>Coach {{ session.coach }}</span>
            <span>{{ session.date }} at {{ session.time }}</span>
            <span>Max {{ session.capacity }}</span>
          </div>
          <button type="button" class="delete-btn" @click="deleteSession(session.id)">
            Delete
          </button>
        </li>
      </ul>
    </section>
  </main>
</template>

<style scoped>
.container {
  max-width: 900px;
  margin: 0 auto;
  padding: 1.5rem;
  font-family: system-ui, -apple-system, sans-serif;
}

.header {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: baseline;
  gap: 0.5rem 1rem;
  margin-bottom: 1.25rem;
}

.header h1 {
  margin: 0;
  font-size: 1.8rem;
}

.count {
  margin: 0;
}

.session-form {
  display: grid;
  grid-template-columns: 1fr;
  gap: 0.75rem;
  margin-bottom: 1rem;
}

.session-form input,
.session-form button {
  padding: 0.6rem 0.75rem;
  font-size: 0.95rem;
  border: 1px solid #cbd5e1;
  border-radius: 6px;
}

.session-form button {
  background-color: #111827;
  color: #ffffff;
  border: none;
  cursor: pointer;
  font-weight: 600;
}

.session-form button:hover {
  background-color: #374151;
}

.error {
  color: #b91c1c;
  background-color: #fef2f2;
  border: 1px solid #fecaca;
  padding: 0.65rem 0.85rem;
  border-radius: 6px;
  margin: 0 0 1rem;
}

.empty-state {
  color: #4b5563;
  margin-top: 1rem;
}

.session-list {
  list-style: none;
  padding: 0;
  margin: 0;
  display: grid;
  gap: 0.75rem;
}

.session-card {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  padding: 1rem;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
}

.session-info {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem 1rem;
  align-items: center;
}

.delete-btn {
  align-self: flex-start;
  padding: 0.45rem 0.8rem;
  border: 1px solid #dc2626;
  background-color: #ffffff;
  color: #dc2626;
  border-radius: 6px;
  cursor: pointer;
}

.delete-btn:hover {
  background-color: #dc2626;
  color: #ffffff;
}

@media (min-width: 640px) {
  .session-form {
    grid-template-columns: repeat(3, 1fr);
  }

  .session-card {
    flex-direction: row;
    justify-content: space-between;
    align-items: center;
  }

  .delete-btn {
    align-self: center;
  }
}

@media (min-width: 900px) {
  .session-form {
    grid-template-columns: 1.5fr 1.2fr 1fr 0.9fr 0.8fr auto;
  }
}
</style>