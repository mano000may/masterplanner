'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/Button'
import { Modal } from '@/components/ui/Modal'
import { Input } from '@/components/ui/Input'
import { ListChecks, Plus, Loader2 } from 'lucide-react'
import { generateBreakdown } from '@/lib/breakdown'
import { TaskDifficulty } from '@/types'

interface GoalDetailActionsProps {
  goalId: string
  goalTitle: string
  goalDescription: string
}

export function GoalDetailActions({ goalId, goalTitle, goalDescription }: GoalDetailActionsProps) {
  const router = useRouter()
  const [showAddTask, setShowAddTask] = useState(false)
  const [isBreakdownLoading, setIsBreakdownLoading] = useState(false)
  const [isTaskLoading, setIsTaskLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleBreakdown = async () => {
    setIsBreakdownLoading(true)
    setError(null)
    try {
      const breakdown = generateBreakdown(goalTitle, goalDescription)

      // Create each generated task via the tasks API
      for (const task of breakdown.tasks) {
        const res = await fetch('/api/tasks', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            goal_id: goalId,
            title: task.title,
            estimated_minutes: task.estimated_minutes,
            difficulty_override: task.suggested_difficulty as TaskDifficulty,
          }),
        })

        if (!res.ok) {
          const err = await res.json()
          throw new Error(err.details?.[0] || 'Failed to create task')
        }
      }

      router.refresh()
    } catch (err) {
      setError((err as Error).message)
    } finally {
      setIsBreakdownLoading(false)
    }
  }

  const handleAddTask = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsTaskLoading(true)
    setError(null)

    const formData = new FormData(e.currentTarget)

    try {
      const res = await fetch('/api/tasks', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          goal_id: goalId,
          title: formData.get('title') as string,
          estimated_minutes: parseInt(formData.get('estimated_minutes') as string, 10),
        }),
      })

      if (!res.ok) {
        const err = await res.json()
        throw new Error(err.details?.[0] || 'Failed to create task')
      }

      setShowAddTask(false)
      router.refresh()
    } catch (err) {
      setError((err as Error).message)
    } finally {
      setIsTaskLoading(false)
    }
  }

  return (
    <>
      {error && (
        <div className="fixed top-4 right-4 z-50 rounded-md bg-red-50 p-4 text-sm text-red-700 shadow-lg">
          {error}
          <button onClick={() => setError(null)} className="ml-4 font-medium underline">Dismiss</button>
        </div>
      )}

      <div className="flex gap-3">
        <Button
          variant="outline"
          className="gap-2"
          onClick={handleBreakdown}
          disabled={isBreakdownLoading}
        >
          {isBreakdownLoading ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <ListChecks className="h-4 w-4 text-indigo-500" />
          )}
          {isBreakdownLoading ? 'Generating...' : 'Auto Breakdown'}
        </Button>
        <Button onClick={() => setShowAddTask(true)} className="gap-2">
          <Plus className="h-4 w-4" /> Add Task
        </Button>
      </div>

      <Modal isOpen={showAddTask} onClose={() => setShowAddTask(false)} title="Add Task">
        <form onSubmit={handleAddTask} className="space-y-4">
          <div className="space-y-2">
            <label htmlFor="task-title" className="text-sm font-medium text-gray-700">
              Task Title
            </label>
            <Input id="task-title" name="title" required placeholder="e.g., Set up database" />
          </div>
          <div className="space-y-2">
            <label htmlFor="task-minutes" className="text-sm font-medium text-gray-700">
              Estimated Minutes
            </label>
            <Input
              id="task-minutes"
              name="estimated_minutes"
              type="number"
              required
              min={15}
              max={240}
              defaultValue={30}
            />
          </div>
          <div className="flex justify-end gap-3 pt-2">
            <Button type="button" variant="outline" onClick={() => setShowAddTask(false)}>
              Cancel
            </Button>
            <Button type="submit" disabled={isTaskLoading}>
              {isTaskLoading ? 'Adding...' : 'Add Task'}
            </Button>
          </div>
        </form>
      </Modal>
    </>
  )
}
