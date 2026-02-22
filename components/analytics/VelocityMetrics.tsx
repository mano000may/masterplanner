import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import { Activity, Flame, CheckCircle } from 'lucide-react'

interface VelocityMetricsProps {
  completionRate: number
  burnoutRisk: number
  averageVelocity: number
}

export function VelocityMetrics({ completionRate, burnoutRisk, averageVelocity }: VelocityMetricsProps) {
  return (
    <div className="grid gap-6 sm:grid-cols-3">
      <Card className="rounded-3xl border-gray-200/50 dark:border-gray-800/50 bg-white/50 dark:bg-gray-900/50 backdrop-blur-xl shadow-sm">
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle className="text-sm font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Completion Rate</CardTitle>
          <div className="h-8 w-8 rounded-full bg-emerald-50 dark:bg-emerald-500/10 flex items-center justify-center">
            <CheckCircle className="h-4 w-4 text-emerald-500 dark:text-emerald-400" />
          </div>
        </CardHeader>
        <CardContent>
          <div className="text-3xl font-black text-gray-900 dark:text-white">{completionRate.toFixed(1)}%</div>
          <p className="text-sm font-medium text-gray-500 dark:text-gray-400 mt-1">Of all tasks</p>
        </CardContent>
      </Card>

      <Card className="rounded-3xl border-gray-200/50 dark:border-gray-800/50 bg-white/50 dark:bg-gray-900/50 backdrop-blur-xl shadow-sm">
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle className="text-sm font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Avg. Daily Velocity</CardTitle>
          <div className="h-8 w-8 rounded-full bg-indigo-50 dark:bg-indigo-500/10 flex items-center justify-center">
            <Activity className="h-4 w-4 text-indigo-500 dark:text-indigo-400" />
          </div>
        </CardHeader>
        <CardContent>
          <div className="text-3xl font-black text-gray-900 dark:text-white">{averageVelocity.toFixed(0)} min</div>
          <p className="text-sm font-medium text-gray-500 dark:text-gray-400 mt-1">Over last 7 days</p>
        </CardContent>
      </Card>

      <Card className="rounded-3xl border-gray-200/50 dark:border-gray-800/50 bg-white/50 dark:bg-gray-900/50 backdrop-blur-xl shadow-sm">
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle className="text-sm font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Burnout Risk</CardTitle>
          <div className={`h-8 w-8 rounded-full flex items-center justify-center ${burnoutRisk > 2 ? 'bg-red-50 dark:bg-red-500/10' : 'bg-orange-50 dark:bg-orange-500/10'}`}>
            <Flame className={`h-4 w-4 ${burnoutRisk > 2 ? 'text-red-500 dark:text-red-400' : 'text-orange-500 dark:text-orange-400'}`} />
          </div>
        </CardHeader>
        <CardContent>
          <div className="text-3xl font-black text-gray-900 dark:text-white">{burnoutRisk} days</div>
          <p className="text-sm font-medium text-gray-500 dark:text-gray-400 mt-1">Consecutive high-load days</p>
        </CardContent>
      </Card>
    </div>
  )
}
