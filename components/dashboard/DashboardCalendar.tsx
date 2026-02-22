'use client'

import { useState } from 'react'
import { format, addMonths, subMonths, startOfMonth, endOfMonth, eachDayOfInterval, isSameMonth, isSameDay, isToday } from 'date-fns'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { Task } from '@/types'
import { cn } from '@/lib/utils'

interface DashboardCalendarProps {
  tasks: Task[]
}

export function DashboardCalendar({ tasks }: DashboardCalendarProps) {
  const [currentDate, setCurrentDate] = useState(new Date())

  const nextMonth = () => setCurrentDate(addMonths(currentDate, 1))
  const prevMonth = () => setCurrentDate(subMonths(currentDate, 1))

  const monthStart = startOfMonth(currentDate)
  const monthEnd = endOfMonth(currentDate)
  const days = eachDayOfInterval({ start: monthStart, end: monthEnd })

  // Group tasks by date
  const tasksByDate = tasks.reduce((acc, task) => {
    if (task.scheduled_date) {
      if (!acc[task.scheduled_date]) acc[task.scheduled_date] = []
      acc[task.scheduled_date].push(task)
    }
    return acc
  }, {} as Record<string, Task[]>)

  return (
    <div className="rounded-3xl border border-gray-200/50 dark:border-gray-800/50 bg-white/50 dark:bg-gray-900/50 backdrop-blur-xl p-6 shadow-sm">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-bold text-gray-900 dark:text-gray-100">
          {format(currentDate, 'MMMM yyyy')}
        </h2>
        <div className="flex gap-2">
          <button onClick={prevMonth} className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
            <ChevronLeft className="h-5 w-5 text-gray-600 dark:text-gray-400" />
          </button>
          <button onClick={nextMonth} className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
            <ChevronRight className="h-5 w-5 text-gray-600 dark:text-gray-400" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-7 gap-1 mb-2">
        {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map(day => (
          <div key={day} className="text-center text-xs font-bold text-gray-400 dark:text-gray-500 py-2 uppercase tracking-wider">
            {day}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-1">
        {/* Add empty cells for offset */}
        {Array.from({ length: monthStart.getDay() }).map((_, i) => (
          <div key={`empty-${i}`} className="aspect-square" />
        ))}
        
        {days.map(day => {
          const dateStr = format(day, 'yyyy-MM-dd')
          const dayTasks = tasksByDate[dateStr] || []
          const isCurrentMonth = isSameMonth(day, currentDate)
          const isCurrentDay = isToday(day)
          const hasTasks = dayTasks.length > 0
          const allCompleted = hasTasks && dayTasks.every(t => t.status === 'COMPLETED')

          return (
            <div
              key={day.toString()}
              className={cn(
                'aspect-square flex flex-col items-center justify-center rounded-2xl text-sm relative transition-all duration-200',
                !isCurrentMonth && 'opacity-0',
                isCurrentDay && 'bg-indigo-600 text-white font-bold shadow-md shadow-indigo-500/30',
                !isCurrentDay && 'hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-700 dark:text-gray-300',
                hasTasks && !isCurrentDay && 'font-semibold'
              )}
            >
              <span>{format(day, 'd')}</span>
              {hasTasks && (
                <div className="absolute bottom-2 flex gap-0.5">
                  <div className={cn(
                    "h-1.5 w-1.5 rounded-full",
                    allCompleted ? "bg-emerald-400" : isCurrentDay ? "bg-white" : "bg-indigo-400"
                  )} />
                </div>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
