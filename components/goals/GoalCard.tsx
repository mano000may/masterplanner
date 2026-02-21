import { Goal } from '@/types'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import { Calendar, Target } from 'lucide-react'
import Link from 'next/link'
import { format, parseISO } from 'date-fns'

export function GoalCard({ goal }: { goal: Goal }) {
  return (
    <Link href={`/dashboard/goals/${goal.id}`}>
      <Card className="transition-all hover:shadow-md hover:border-blue-300 cursor-pointer h-full">
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <CardTitle className="text-lg">{goal.title}</CardTitle>
            <Target className="h-5 w-5 text-blue-500" />
          </div>
        </CardHeader>
        <CardContent>
          {goal.description && (
            <p className="text-sm text-gray-500 line-clamp-2 mb-4">{goal.description}</p>
          )}
          <div className="flex items-center justify-between text-xs text-gray-500">
            <span className="flex items-center gap-1">
              <Calendar className="h-3 w-3" />
              {goal.target_date ? format(parseISO(goal.target_date), 'MMM d, yyyy') : 'No target date'}
            </span>
            <span className={`px-2 py-1 rounded-full font-medium ${
              goal.status === 'ACTIVE' ? 'bg-blue-100 text-blue-800' :
              goal.status === 'COMPLETED' ? 'bg-green-100 text-green-800' :
              'bg-gray-100 text-gray-800'
            }`}>
              {goal.status}
            </span>
          </div>
        </CardContent>
      </Card>
    </Link>
  )
}
