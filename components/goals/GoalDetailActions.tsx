'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useStore } from '@/lib/StoreProvider'
import { Button } from '@/components/ui/Button'
import { Modal } from '@/components/ui/Modal'
import { Input } from '@/components/ui/Input'
import { ListChecks, Plus, Loader2, Trash2 } from 'lucide-react'
import { generateBreakdown } from '@/lib/breakdown'
import { classifyTask } from '@/lib/classification'

interface GoalDetailActionsProps {
  goalId: string
  goalTitle: string
  goalDescription: string
}

export function GoalDetailActions({ goalId, goalTitle, goalDescription }: GoalDetailActionsProps) {
  const router = useRouter()
  const { createTask, deleteGoal } = useStore()
  const [showAddTask, setShowAddTask] = useState(false)
  const [isBreakdownLoading, setIsBreakdownLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleDeleteGoal = () => {
    if (confirm('Are you sure you want to delete this goal? All associated tasks will also be deleted.')) {
      deleteGoal(goalId)
      router.push('/dashboard/goals')
    }
  }

  const handleBreakdown = () => {
    setIsBreakdownLoading(true)
    setError(null)
    try {
      const breakdown = generateBreakdown(goalTitle, goalDescription)

      for (const task of breakdown.tasks) {
        createTask({
          goal_id: goalId,
          title: task.title,
          estimated_minutes: task.estimated_minutes,
          difficulty: task.suggested_difficulty,
        })
      }
    } catch (err) {
      setError((err as Error).message)
    } finally {
      setIsBreakdownLoading(false)
    }
  }

  const handleAddTask = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setError(null)

    const formData = new FormData(e.currentTarget)
    const title = formData.get('title') as string
    const estimated_minutes = parseInt(formData.get('estimated_minutes') as string, 10)

    try {
      const difficulty = classifyTask({ title, estimated_minutes })

      createTask({
        goal_id: goalId,
        title,
        estimated_minutes,
        difficulty,
      })

      setShowAddTask(false)
    } catch (err) {
      setError((err as Error).message)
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

      <div className="flex flex-wrap gap-3">
        <Button
          variant="destructive"
          className="gap-2 rounded-full"
          onClick={handleDeleteGoal}
        >
          <Trash2 className="h-4 w-4" /> Delete
        </Button>
        <Button
          variant="outline"
          className="gap-2 rounded-full"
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
        <Button onClick={() => setShowAddTask(true)} className="gap-2 rounded-full bg-indigo-600 hover:bg-indigo-700 text-white shadow-md shadow-indigo-500/20">
          <Plus className="h-4 w-4" /> Add Task
        </Button>
      </div>

      <Modal isOpen={showAddTask} onClose={() => setShowAddTask(false)} title="Add Task">
        <form onSubmit={handleAddTask} className="space-y-6">
          <div className="space-y-2">
            <label htmlFor="task-title" className="text-sm font-bold text-gray-700 dark:text-gray-300">
              Task Title
            </label>
            <Input id="task-title" name="title" required placeholder="e.g., Set up database" />
          </div>
          <div className="space-y-2">
            <label htmlFor="task-minutes" className="text-sm font-bold text-gray-700 dark:text-gray-300">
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
          <div className="flex justify-end gap-3 pt-4">
            <Button type="button" variant="outline" onClick={() => setShowAddTask(false)} className="rounded-full px-6">
              Cancel
            </Button>
            <Button type="submit" className="rounded-full bg-indigo-600 hover:bg-indigo-700 text-white shadow-md shadow-indigo-500/20 px-8">
              Add Task
            </Button>
          </div>
        </form>
      </Modal>
    </>
  )
}
