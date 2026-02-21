import { GoalForm } from '@/components/goals/GoalForm'

export default function NewGoalPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Create New Goal</h1>
        <p className="text-sm text-gray-500">Define your objective and let AI break it down.</p>
      </div>

      <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
        <GoalForm />
      </div>
    </div>
  )
}
