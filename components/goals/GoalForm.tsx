'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useStore } from '@/lib/StoreProvider'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'

export function GoalForm() {
  const router = useRouter()
  const { createGoal } = useStore()
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsLoading(true)
    setError(null)

    try {
      const formData = new FormData(e.currentTarget)
      const title = formData.get('title') as string
      const description = formData.get('description') as string
      const target_date = formData.get('target_date') as string

      if (!title.trim()) {
        throw new Error('Title is required')
      }

      const goal = createGoal({
        title,
        description: description || null,
        target_date: target_date || null,
      })

      router.push(`/dashboard/goals/${goal.id}`)
    } catch (err) {
      setError((err as Error).message)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6 max-w-xl">
      {error && (
        <div className="rounded-xl bg-red-50 dark:bg-red-900/30 p-4 text-sm text-red-700 dark:text-red-400">
          {error}
        </div>
      )}

      <div className="space-y-2">
        <label htmlFor="title" className="text-sm font-bold text-gray-700 dark:text-gray-300">
          Goal Title
        </label>
        <Input
          id="title"
          name="title"
          required
          placeholder="e.g., Launch MVP"
          className="text-lg"
        />
      </div>

      <div className="space-y-2">
        <label htmlFor="description" className="text-sm font-bold text-gray-700 dark:text-gray-300">
          Description (Optional)
        </label>
        <textarea
          id="description"
          name="description"
          rows={4}
          className="flex w-full rounded-xl border border-gray-300 dark:border-gray-700 bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm px-4 py-3 text-sm text-gray-900 dark:text-gray-100 placeholder:text-gray-500 dark:placeholder:text-gray-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 transition-all duration-200"
          placeholder="Describe your goal..."
        />
      </div>

      <div className="space-y-2">
        <label htmlFor="target_date" className="text-sm font-bold text-gray-700 dark:text-gray-300">
          Target Date (Optional)
        </label>
        <Input
          id="target_date"
          name="target_date"
          type="date"
        />
      </div>

      <div className="flex justify-end gap-4 pt-4">
        <Button type="button" variant="outline" onClick={() => router.back()} className="rounded-full px-6">
          Cancel
        </Button>
        <Button type="submit" disabled={isLoading} className="rounded-full bg-indigo-600 hover:bg-indigo-700 text-white shadow-md shadow-indigo-500/20 px-8">
          {isLoading ? 'Creating...' : 'Create Goal'}
        </Button>
      </div>
    </form>
  )
}
