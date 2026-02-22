'use client'

import { Task } from '@/types'
import { DayColumn } from './DayColumn'

interface CalendarViewProps {
  tasks: Task[]
}

export function CalendarView({ tasks }: CalendarViewProps) {
  // Group tasks by scheduled_date
  const groupedTasks = tasks.reduce((acc, task) => {
    if (task.scheduled_date) {
      if (!acc[task.scheduled_date]) {
        acc[task.scheduled_date] = []
      }
      acc[task.scheduled_date].push(task)
    }
    return acc
  }, {} as Record<string, Task[]>)

  const sortedDates = Object.keys(groupedTasks).sort()

  if (sortedDates.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-3xl border-2 border-dashed border-gray-300/50 dark:border-gray-700/50 bg-white/30 dark:bg-gray-900/30 backdrop-blur-sm p-16 text-center transition-colors">
        <div className="h-16 w-16 rounded-full bg-indigo-50 dark:bg-indigo-500/10 flex items-center justify-center mb-4">
          <span className="text-2xl">📅</span>
        </div>
        <h3 className="text-xl font-bold text-gray-900 dark:text-white">No scheduled tasks</h3>
        <p className="mt-2 text-gray-500 dark:text-gray-400 max-w-sm">Generate a schedule to see your tasks here. We'll automatically balance your workload.</p>
      </div>
    )
  }

  return (
    <div className="flex gap-6 overflow-x-auto pb-6 snap-x">
      {sortedDates.map(date => (
        <div key={date} className="snap-start">
          <DayColumn
            date={date}
            tasks={groupedTasks[date]}
          />
        </div>
      ))}
    </div>
  )
}
