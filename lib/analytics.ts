import { Task } from '@/types'
import { subDays, format, isAfter, startOfDay } from 'date-fns'

export interface VelocityMetric {
  date: string
  minutes: number
}

export function getWeeklyVelocity(tasks: Task[], userId: string): VelocityMetric[] {
  const sevenDaysAgo = startOfDay(subDays(new Date(), 7))
  
  const completedTasks = tasks.filter(
    (t) =>
      t.user_id === userId &&
      t.status === 'COMPLETED' &&
      t.scheduled_date &&
      isAfter(new Date(t.scheduled_date), sevenDaysAgo)
  )

  const velocityMap: Record<string, number> = {}
  
  // Initialize last 7 days with 0
  for (let i = 6; i >= 0; i--) {
    const dateStr = format(subDays(new Date(), i), 'yyyy-MM-dd')
    velocityMap[dateStr] = 0
  }

  completedTasks.forEach((task) => {
    if (task.scheduled_date) {
      const dateStr = format(new Date(task.scheduled_date), 'yyyy-MM-dd')
      if (velocityMap[dateStr] !== undefined) {
        velocityMap[dateStr] += task.estimated_minutes
      }
    }
  })

  return Object.entries(velocityMap).map(([date, minutes]) => ({
    date,
    minutes,
  }))
}

export function calculateCompletionRate(tasks: Task[]): number {
  if (tasks.length === 0) return 0
  const completed = tasks.filter((t) => t.status === 'COMPLETED').length
  return (completed / tasks.length) * 100
}

export function calculateBurnoutRisk(tasks: Task[], maxHardTasksPerDay: number): number {
  // Days in a row where completed HARD tasks > max_hard_tasks_per_day
  const completedHardTasks = tasks.filter(
    (t) => t.status === 'COMPLETED' && t.difficulty === 'HARD' && t.scheduled_date
  )

  const hardTasksPerDay: Record<string, number> = {}
  completedHardTasks.forEach((task) => {
    if (task.scheduled_date) {
      const dateStr = format(new Date(task.scheduled_date), 'yyyy-MM-dd')
      hardTasksPerDay[dateStr] = (hardTasksPerDay[dateStr] || 0) + 1
    }
  })

  let currentStreak = 0
  let maxStreak = 0

  // Sort dates to check consecutive days
  const sortedDates = Object.keys(hardTasksPerDay).sort()

  for (let i = 0; i < sortedDates.length; i++) {
    const date = sortedDates[i]
    if (hardTasksPerDay[date] > maxHardTasksPerDay) {
      currentStreak++
      if (currentStreak > maxStreak) {
        maxStreak = currentStreak
      }
    } else {
      currentStreak = 0
    }
  }

  return maxStreak
}
