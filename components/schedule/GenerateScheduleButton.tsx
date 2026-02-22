'use client'

import { useState } from 'react'
import { useStore } from '@/lib/StoreProvider'
import { Button } from '@/components/ui/Button'
import { RefreshCw, Loader2 } from 'lucide-react'
import { format, addDays } from 'date-fns'
import { generateSchedule } from '@/lib/scheduler'

export function GenerateScheduleButton() {
  const { tasks, profile, bulkUpdateTaskSchedule } = useStore()
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleGenerate = () => {
    setIsLoading(true)
    setError(null)

    try {
      const pendingUnscheduled = tasks.filter((t) => t.status === 'PENDING' && !t.scheduled_date)

      if (pendingUnscheduled.length === 0) {
        setError('No pending unscheduled tasks to schedule. Create tasks on your goals first.')
        return
      }

      const startDate = new Date()
      const endDate = addDays(new Date(), 7)

      const result = generateSchedule(pendingUnscheduled, profile, startDate, endDate)

      const updates: { id: string; scheduled_date: string }[] = []
      for (const [date, stats] of Object.entries(result.scheduledTasks)) {
        for (const task of stats.tasks) {
          updates.push({ id: task.id, scheduled_date: date })
        }
      }

      if (updates.length > 0) {
        bulkUpdateTaskSchedule(updates)
      }

      if (result.unschedulable.length > 0) {
        setError(`${result.unschedulable.length} task(s) could not be scheduled (not enough capacity).`)
      }
    } catch (err) {
      setError((err as Error).message)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div>
      {error && (
        <div className="mb-2 rounded-md bg-amber-50 dark:bg-amber-900/30 p-2 text-sm text-amber-700 dark:text-amber-400">
          {error}
        </div>
      )}
      <Button onClick={handleGenerate} disabled={isLoading} className="gap-2 rounded-full bg-indigo-600 hover:bg-indigo-700 text-white shadow-md shadow-indigo-500/20 px-6">
        {isLoading ? (
          <Loader2 className="h-5 w-5 animate-spin" />
        ) : (
          <RefreshCw className="h-5 w-5" />
        )}
        {isLoading ? 'Generating...' : 'Auto-Schedule'}
      </Button>
    </div>
  )
}
