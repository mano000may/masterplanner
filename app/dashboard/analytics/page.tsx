'use client'

import { useStore } from '@/lib/StoreProvider'
import { VelocityMetrics } from '@/components/analytics/VelocityMetrics'
import { ProgressChart } from '@/components/analytics/ProgressChart'
import { getWeeklyVelocity, calculateCompletionRate, calculateBurnoutRisk } from '@/lib/analytics'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'

export default function AnalyticsPage() {
  const { profile, tasks } = useStore()

  const velocityData = getWeeklyVelocity(tasks, 'local-user')
  const completionRate = calculateCompletionRate(tasks)
  const burnoutRisk = calculateBurnoutRisk(tasks, profile.max_hard_tasks_per_day)
  const averageVelocity = velocityData.reduce((acc, curr) => acc + curr.minutes, 0) / 7

  return (
    <div className="space-y-8">
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold text-gray-900 dark:text-white tracking-tight">Analytics</h1>
        <p className="mt-2 text-lg text-gray-600 dark:text-gray-400">Track your progress, velocity, and burnout risk.</p>
      </div>

      <VelocityMetrics
        completionRate={completionRate}
        burnoutRisk={burnoutRisk}
        averageVelocity={averageVelocity}
      />

      <div className="grid gap-8 lg:grid-cols-2 mt-8">
        <Card className="col-span-2 rounded-3xl border-gray-200/50 dark:border-gray-800/50 bg-white/50 dark:bg-gray-900/50 backdrop-blur-xl shadow-sm">
          <CardHeader>
            <CardTitle className="text-xl font-bold">Weekly Velocity</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[350px] w-full">
              <ProgressChart data={velocityData} />
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
