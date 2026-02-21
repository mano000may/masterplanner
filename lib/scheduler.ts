import { Task, Profile } from '@/types'
import { addDays, format, isAfter, startOfDay } from 'date-fns'

export interface ScheduleDayStats {
  totalMinutes: number
  hardCount: number
  tasks: Task[]
}

export interface ScheduleResult {
  scheduledTasks: Record<string, ScheduleDayStats>
  unschedulable: Task[]
}

export function generateSchedule(
  tasks: Task[],
  userProfile: Profile,
  startDate: Date,
  endDate: Date
): ScheduleResult {
  // 1. Sort tasks: HARD tasks first, then by estimated_minutes descending
  const sortedTasks = [...tasks].sort((a, b) => {
    if (a.difficulty === 'HARD' && b.difficulty !== 'HARD') return -1
    if (a.difficulty !== 'HARD' && b.difficulty === 'HARD') return 1
    return b.estimated_minutes - a.estimated_minutes
  })

  // Initialize schedule map
  const scheduleMap: Record<string, ScheduleDayStats> = {}
  let currentDate = startOfDay(startDate)
  const end = startOfDay(endDate)

  while (!isAfter(currentDate, end)) {
    const dateStr = format(currentDate, 'yyyy-MM-dd')
    scheduleMap[dateStr] = {
      totalMinutes: 0,
      hardCount: 0,
      tasks: [],
    }
    currentDate = addDays(currentDate, 1)
  }

  const unschedulable: Task[] = []
  const availableDays = Object.keys(scheduleMap)

  for (const task of sortedTasks) {
    let scheduled = false

    for (const day of availableDays) {
      const dayStats = scheduleMap[day]

      // Check Constraints
      if (dayStats.totalMinutes + task.estimated_minutes > userProfile.daily_capacity_minutes) {
        continue
      }

      if (task.difficulty === 'HARD' && dayStats.hardCount >= userProfile.max_hard_tasks_per_day) {
        continue
      }

      // Assign Task
      dayStats.tasks.push({ ...task, scheduled_date: day })
      dayStats.totalMinutes += task.estimated_minutes
      if (task.difficulty === 'HARD') {
        dayStats.hardCount += 1
      }

      scheduled = true
      break // Move to next task
    }

    if (!scheduled) {
      unschedulable.push(task)
    }
  }

  return { scheduledTasks: scheduleMap, unschedulable }
}
