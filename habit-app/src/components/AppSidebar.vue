<script setup lang="ts">
import type { GoalItem } from '../composables/useGoalItem'
import GoalsPage from './goals/GoalsPage.vue'

defineProps<{
  goals: GoalItem[]
  selectedGoalId: string
}>()

const emit = defineEmits<{
  (e: 'select-goal', goalId: string): void
  (e: 'close'): void
}>()
</script>

<template>
  <aside class="space-y-3">
    <GoalsPage
      :goals="goals"
      :selected-goal-id="selectedGoalId"
      @select-goal="
        (goalId: string) => {
          emit('select-goal', goalId)
          emit('close')
        }
      "
    />
  </aside>
</template>
