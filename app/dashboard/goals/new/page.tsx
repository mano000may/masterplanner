'use client'

import { GoalForm } from '@/components/goals/GoalForm'

export default function NewGoalPage() {
  return (
    <div className="space-y-8 max-w-3xl mx-auto">
      <div className="text-center mb-10">
        <h1 className="text-4xl font-extrabold text-gray-900 dark:text-white tracking-tight">Create New Goal</h1>
        <p className="mt-3 text-lg text-gray-600 dark:text-gray-400">Define your objective and let's break it down into actionable tasks.</p>
      </div>

      <div className="rounded-3xl border border-gray-200/50 dark:border-gray-800/50 bg-white/50 dark:bg-gray-900/50 backdrop-blur-xl p-8 sm:p-10 shadow-xl transition-colors">
        <GoalForm />
      </div>
    </div>
  )
}
