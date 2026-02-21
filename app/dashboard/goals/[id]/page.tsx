import { createClient } from '@/lib/supabase/server'
import { notFound } from 'next/navigation'
import { DashboardTaskList } from '@/components/tasks/DashboardTaskList'
import { GoalDetailActions } from '@/components/goals/GoalDetailActions'
import { Calendar, Target } from 'lucide-react'
import { format, parseISO } from 'date-fns'

export default async function GoalDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) return null

  const { data: goal, error: goalError } = await supabase
    .from('goals')
    .select('*')
    .eq('id', id)
    .eq('user_id', user.id)
    .single()

  if (goalError || !goal) {
    notFound()
  }

  const { data: tasks } = await supabase
    .from('tasks')
    .select('*')
    .eq('goal_id', goal.id)
    .order('created_at', { ascending: false })

  return (
    <div className="space-y-8">
      <div className="flex items-start justify-between">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-bold text-gray-900">{goal.title}</h1>
            <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${
              goal.status === 'ACTIVE' ? 'bg-blue-100 text-blue-800' :
              goal.status === 'COMPLETED' ? 'bg-green-100 text-green-800' :
              'bg-gray-100 text-gray-800'
            }`}>
              {goal.status}
            </span>
          </div>
          {goal.description && (
            <p className="mt-2 text-gray-600 max-w-3xl">{goal.description}</p>
          )}
          <div className="mt-4 flex items-center gap-4 text-sm text-gray-500">
            <span className="flex items-center gap-1.5">
              <Calendar className="h-4 w-4" />
              Target: {goal.target_date ? format(parseISO(goal.target_date), 'MMM d, yyyy') : 'None'}
            </span>
            <span className="flex items-center gap-1.5">
              <Target className="h-4 w-4" />
              {tasks?.length || 0} Tasks
            </span>
          </div>
        </div>
        <GoalDetailActions goalId={goal.id} goalTitle={goal.title} goalDescription={goal.description || ''} />
      </div>

      <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
        <h2 className="text-lg font-semibold text-gray-900 mb-6">Tasks</h2>
        <DashboardTaskList tasks={tasks || []} />
      </div>
    </div>
  )
}
