'use client'

import { useStore } from '@/lib/StoreProvider'
import { useParams } from 'next/navigation'
import { notFound } from 'next/navigation'
import { GoalDetailActions } from '@/components/goals/GoalDetailActions'
import { TaskList } from '@/components/tasks/TaskList'
import { Calendar, Target, ListChecks } from 'lucide-react'
import { format, parseISO } from 'date-fns'

export default function GoalDetailPage() {
  const { id } = useParams<{ id: string }>()
  const { goals, tasks } = useStore()

  const goal = goals.find((g) => g.id === id)
  if (!goal) {
    notFound()
  }

  const goalTasks = tasks.filter((t) => t.goal_id === goal.id)

  return (
    <div className="space-y-10">
      <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <h1 className="text-3xl font-extrabold text-gray-900 dark:text-white tracking-tight">{goal.title}</h1>
            <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${
              goal.status === 'ACTIVE' ? 'bg-indigo-100 text-indigo-800 dark:bg-indigo-900/30 dark:text-indigo-300' :
              goal.status === 'COMPLETED' ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-300' :
              'bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-300'
            }`}>
              {goal.status}
            </span>
          </div>
          {goal.description && (
            <p className="text-lg text-gray-600 dark:text-gray-400 max-w-3xl leading-relaxed">{goal.description}</p>
          )}
          <div className="flex flex-wrap items-center gap-6 text-sm font-medium text-gray-500 dark:text-gray-400">
            <div className="flex items-center gap-2 bg-white/50 dark:bg-gray-900/50 backdrop-blur-sm px-3 py-1.5 rounded-xl border border-gray-200/50 dark:border-gray-800/50 shadow-sm">
              <Calendar className="h-4 w-4 text-indigo-500" />
              Target: {goal.target_date ? format(parseISO(goal.target_date), 'MMM d, yyyy') : 'None'}
            </div>
            <div className="flex items-center gap-2 bg-white/50 dark:bg-gray-900/50 backdrop-blur-sm px-3 py-1.5 rounded-xl border border-gray-200/50 dark:border-gray-800/50 shadow-sm">
              <Target className="h-4 w-4 text-indigo-500" />
              {goalTasks.length} Tasks
            </div>
          </div>
        </div>
        <GoalDetailActions goalId={goal.id} goalTitle={goal.title} goalDescription={goal.description || ''} />
      </div>

      <div className="rounded-3xl border border-gray-200/50 dark:border-gray-800/50 bg-white/50 dark:bg-gray-900/50 backdrop-blur-xl p-8 shadow-sm transition-colors">
        <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-8 flex items-center gap-2">
          <ListChecks className="h-5 w-5 text-indigo-500" />
          Tasks
        </h2>
        <TaskList tasks={goalTasks} />
      </div>
    </div>
  )
}
