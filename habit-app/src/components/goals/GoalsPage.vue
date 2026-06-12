<script setup lang="ts">
import type { GoalItem } from '../../composables/useGoalItem'
import GoalComponent from './GoalComponent.vue'

defineProps<{
  goals: GoalItem[]
  selectedGoalId: string
}>()

const emit = defineEmits<{
  (e: 'select-goal', goalId: string): void
}>()
</script>

<template>
  <div class="space-y-2">
    <GoalComponent
      v-for="goal in goals"
      :key="goal.id"
      :goal="goal"
      :is-active="selectedGoalId === goal.id"
      @select-goal="(goalId: string) => emit('select-goal', goalId)"
    />
  </div>
</template>
