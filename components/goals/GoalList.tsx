import { Goal } from '@/types'
import { GoalCard } from './GoalCard'

export function GoalList({ goals }: { goals: Goal[] }) {
  if (goals.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-lg border border-dashed border-gray-300 p-12 text-center">
        <h3 className="mt-2 text-sm font-semibold text-gray-900">No goals</h3>
        <p className="mt-1 text-sm text-gray-500">Get started by creating a new goal.</p>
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
