'use client'

import { useStore } from '@/lib/StoreProvider'
import { GoalList } from '@/components/goals/GoalList'
import { Button } from '@/components/ui/Button'
import { Plus } from 'lucide-react'
import Link from 'next/link'

export default function GoalsPage() {
  const { goals } = useStore()

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-gray-900 dark:text-white tracking-tight">Your Goals</h1>
          <p className="mt-2 text-lg text-gray-600 dark:text-gray-400">Manage your high-level objectives and track progress.</p>
        </div>
        <Link href="/dashboard/goals/new">
          <Button className="gap-2 rounded-full bg-indigo-600 hover:bg-indigo-700 text-white shadow-md shadow-indigo-500/20 px-6">
            <Plus className="h-5 w-5" /> Create Goal
          </Button>
        </Link>
      </div>

      <div className="pt-4">
        <GoalList goals={goals} />
      </div>
    </div>
  )
}
