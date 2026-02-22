'use client'

import { useStore } from '@/lib/StoreProvider'
import { CalendarView } from '@/components/schedule/CalendarView'
import { GenerateScheduleButton } from '@/components/schedule/GenerateScheduleButton'
import { format, addDays } from 'date-fns'

export default function SchedulePage() {
  const { tasks } = useStore()

  const today = format(new Date(), 'yyyy-MM-dd')
  const nextWeek = format(addDays(new Date(), 7), 'yyyy-MM-dd')

  const scheduledTasks = tasks.filter(
    (t) => t.scheduled_date && t.scheduled_date >= today && t.scheduled_date <= nextWeek
  )

  return (
    <div className="space-y-8 h-full flex flex-col">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 shrink-0">
        <div>
          <h1 className="text-3xl font-extrabold text-gray-900 dark:text-white tracking-tight">Schedule</h1>
          <p className="mt-2 text-lg text-gray-600 dark:text-gray-400">Your upcoming tasks for the next 7 days.</p>
        </div>
        <GenerateScheduleButton />
      </div>

      <div className="flex-1 min-h-0 pt-4">
        <CalendarView tasks={scheduledTasks} />
      </div>
    </div>
  )
}
