import { createClient } from '@/lib/supabase/server'
import { VelocityMetrics } from '@/components/analytics/VelocityMetrics'
import { ProgressChart } from '@/components/analytics/ProgressChart'
import { getWeeklyVelocity, calculateCompletionRate, calculateBurnoutRisk } from '@/lib/analytics'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'

export default async function AnalyticsPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) return null

  const { data: profile } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', user.id)
    .single()

  const { data: tasks } = await supabase
    .from('tasks')
    .select('*')
    .eq('user_id', user.id)

  const allTasks = tasks || []
  const velocityData = getWeeklyVelocity(allTasks, user.id)
  const completionRate = calculateCompletionRate(allTasks)
  const burnoutRisk = calculateBurnoutRisk(allTasks, profile?.max_hard_tasks_per_day || 2)
  
  const averageVelocity = velocityData.reduce((acc, curr) => acc + curr.minutes, 0) / 7

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Analytics</h1>
        <p className="text-sm text-gray-500">Track your progress and velocity.</p>
      </div>

      <VelocityMetrics 
        completionRate={completionRate}
        burnoutRisk={burnoutRisk}
        averageVelocity={averageVelocity}
      />

      <div className="grid gap-8 lg:grid-cols-2">
        <Card className="col-span-2">
          <CardHeader>
            <CardTitle>Weekly Velocity</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[300px] w-full">
              <ProgressChart data={velocityData} />
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
