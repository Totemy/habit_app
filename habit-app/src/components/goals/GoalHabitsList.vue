<script setup lang="ts">
import type { Habit } from '../../types/Habit'
import HabitSidebarItem from '../HabitSidebarItem.vue'

defineProps<{
  habits: Habit[]
  activeHabitId: string | null
}>()

const emit = defineEmits<{
  (e: 'select-habit', habitId: string): void
}>()
</script>

<template>
  <section class="card p-4 space-y-3">
    <h3 class="px-2 text-sm uppercase tracking-wide text-gray-400">Habits</h3>

    <div class="space-y-2">
      <HabitSidebarItem
        v-for="habit in habits"
        :key="habit.id"
        :habit="habit"
        :is-active="activeHabitId === habit.id"
        :is-editing="false"
        :is-resizing="false"
        @click="emit('select-habit', habit.id)"
        @rename="() => undefined"
        @resize="() => undefined"
        @open-menu="() => undefined"
      />

      <p v-if="habits.length === 0" class="px-3 py-2 text-sm text-gray-400">
        No habits in this goal.
      </p>
    </div>
  </section>
</template>
