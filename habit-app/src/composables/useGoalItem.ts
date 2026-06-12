import { computed, ref, type ComputedRef, type Ref } from 'vue'
import type { Habit } from '../types/Habit'

export interface GoalItem {
  id: string
  title: string
}

// The first goal is a parent container for current habits until goal management is implemented.
export const useGoalItem = (
  habits: Ref<Habit[]> | ComputedRef<Habit[]>,
): {
  goals: Ref<GoalItem[]>
  selectedGoalId: Ref<string>
  setSelectedGoal: (goalId: string) => void
  habitsByGoal: (goalId: string) => ComputedRef<Habit[]>
} => {
  const goals = ref<GoalItem[]>([
    {
      id: 'goal-default',
      title: 'Goals',
    },
  ])

  const selectedGoalId = ref(goals.value[0]?.id ?? 'goal-default')

  const setSelectedGoal = (goalId: string) => {
    const exists = goals.value.some((goal) => goal.id === goalId)
    if (!exists) return

    selectedGoalId.value = goalId
  }

  const habitsByGoal = (goalId: string) =>
    computed(() => {
      const goalExists = goals.value.some((goal) => goal.id === goalId)
      if (!goalExists) return []

      return habits.value
    })

  return {
    goals,
    selectedGoalId,
    setSelectedGoal,
    habitsByGoal,
  }
}
