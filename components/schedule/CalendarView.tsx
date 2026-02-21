'use client'

import { Task } from '@/types'
import { DayColumn } from './DayColumn'
import { useState } from 'react'
import { useRouter } from 'next/navigation'

interface CalendarViewProps {
  tasks: Task[]
}

export function CalendarView({ tasks }: CalendarViewProps) {
  const router = useRouter()
  const [isUpdating, setIsUpdating] = useState(false)

  const handleToggleStatus = async (taskId: string, newStatus: Task['status']) => {
    setIsUpdating(true)
    try {
      await fetch(`/api/tasks/${taskId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus }),
      })
      router.refresh()
    } finally {
      setIsUpdating(false)
    }
  }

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
      <div className="flex flex-col items-center justify-center rounded-lg border border-dashed border-gray-300 p-12 text-center">
        <h3 className="mt-2 text-sm font-semibold text-gray-900">No scheduled tasks</h3>
        <p className="mt-1 text-sm text-gray-500">Generate a schedule to see your tasks here.</p>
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
            onToggleStatus={handleToggleStatus}
          />
        </div>
      ))}
    </div>
  )
}
