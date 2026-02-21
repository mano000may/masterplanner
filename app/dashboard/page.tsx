import { createClient } from '@/lib/supabase/server'
import { GoalList } from '@/components/goals/GoalList'
import { DashboardTaskList } from '@/components/tasks/DashboardTaskList'
import { format } from 'date-fns'
import Link from 'next/link'
import { Button } from '@/components/ui/Button'
import { Plus } from 'lucide-react'

export default async function DashboardPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) return null

  // Fetch active goals
  const { data: goals } = await supabase
    .from('goals')
    .select('*')
    .eq('user_id', user.id)
    .eq('status', 'ACTIVE')
    .order('created_at', { ascending: false })
    .limit(3)

  // Fetch today's tasks
  const today = format(new Date(), 'yyyy-MM-dd')
  const { data: tasks } = await supabase
    .from('tasks')
    .select('*')
    .eq('user_id', user.id)
    .eq('scheduled_date', today)
    .order('status', { ascending: false })

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Welcome back</h1>
        <p className="text-sm text-gray-500">Here's what's happening today.</p>
      </div>

      <div className="grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-gray-900">Today's Tasks</h2>
            <Link href="/dashboard/schedule">
              <Button variant="outline" size="sm">View Schedule</Button>
            </Link>
          </div>
          <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
            <DashboardTaskList tasks={tasks || []} />
          </div>
        </div>

        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-gray-900">Active Goals</h2>
            <Link href="/dashboard/goals/new">
              <Button size="sm" className="gap-1">
                <Plus className="h-4 w-4" /> New
              </Button>
            </Link>
          </div>
          <GoalList goals={goals || []} />
        </div>
      </div>
    </div>
  )
}
