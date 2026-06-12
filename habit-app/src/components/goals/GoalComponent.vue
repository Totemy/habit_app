<script setup lang="ts">
import type { GoalItem } from '../../composables/useGoalItem'

defineProps<{
  goal: GoalItem
  isActive: boolean
}>()

const emit = defineEmits<{
  (e: 'select-goal', goalId: string): void
}>()
</script>

<template>
  <button
    class="w-full rounded-lg px-3 py-2 text-left transition"
    :class="
      isActive
        ? 'bg-surface-hover text-white'
        : 'hover:bg-surface-hover text-gray-300'
    "
    @click="emit('select-goal', goal.id)"
  >
    <span class="font-semibold">{{ goal.title }}</span>
  </button>
</template>
