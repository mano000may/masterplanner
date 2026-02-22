import { Goal } from '@/types'
import { GoalCard } from './GoalCard'

export function GoalList({ goals }: { goals: Goal[] }) {
  if (goals.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-3xl border-2 border-dashed border-gray-300/50 dark:border-gray-700/50 bg-white/30 dark:bg-gray-900/30 backdrop-blur-sm p-16 text-center transition-colors">
        <div className="h-16 w-16 rounded-full bg-indigo-50 dark:bg-indigo-500/10 flex items-center justify-center mb-4">
          <span className="text-2xl">🎯</span>
        </div>
        <h3 className="text-xl font-bold text-gray-900 dark:text-white">No goals yet</h3>
        <p className="mt-2 text-gray-500 dark:text-gray-400 max-w-sm">Get started by creating a new goal. We'll help you break it down into manageable tasks.</p>
      </div>
    )
  }

  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {goals.map((goal) => (
        <GoalCard key={goal.id} goal={goal} />
      ))}
    </div>
  )
}
