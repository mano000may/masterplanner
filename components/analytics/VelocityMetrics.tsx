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
      <Card>
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle className="text-sm font-medium text-gray-500">Completion Rate</CardTitle>
          <CheckCircle className="h-4 w-4 text-green-500" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{completionRate.toFixed(1)}%</div>
          <p className="text-xs text-gray-500 mt-1">Of all tasks</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle className="text-sm font-medium text-gray-500">Avg. Daily Velocity</CardTitle>
          <Activity className="h-4 w-4 text-blue-500" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{averageVelocity.toFixed(0)} min</div>
          <p className="text-xs text-gray-500 mt-1">Over last 7 days</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle className="text-sm font-medium text-gray-500">Burnout Risk</CardTitle>
          <Flame className={`h-4 w-4 ${burnoutRisk > 2 ? 'text-red-500' : 'text-orange-500'}`} />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{burnoutRisk} days</div>
          <p className="text-xs text-gray-500 mt-1">Consecutive high-load days</p>
        </CardContent>
      </Card>
    </div>
  )
}
