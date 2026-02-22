import { Goal } from '@/types'
import { Calendar, Target, ArrowRight } from 'lucide-react'
import Link from 'next/link'
import { format, parseISO } from 'date-fns'

export function GoalCard({ goal }: { goal: Goal }) {
  return (
    <Link href={`/dashboard/goals/${goal.id}`} className="group block h-full">
      <div className="relative h-full rounded-3xl border border-gray-200/50 dark:border-gray-800/50 bg-white/50 dark:bg-gray-900/50 backdrop-blur-xl p-6 shadow-sm transition-all duration-300 hover:shadow-md hover:-translate-y-1 hover:border-indigo-300/50 dark:hover:border-indigo-700/50 overflow-hidden">
        <div className="absolute top-0 right-0 p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 translate-x-2 group-hover:translate-x-0">
          <ArrowRight className="h-5 w-5 text-indigo-500" />
        </div>
        
        <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-50 dark:bg-indigo-500/10 text-indigo-600 dark:text-indigo-400">
          <Target className="h-6 w-6" />
        </div>
        
        <h3 className="mb-2 text-xl font-bold text-gray-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
          {goal.title}
        </h3>
        
        {goal.description && (
          <p className="mb-6 text-sm text-gray-500 dark:text-gray-400 line-clamp-2 leading-relaxed">
            {goal.description}
          </p>
        )}
        
        <div className="mt-auto flex items-center justify-between text-xs font-bold tracking-wide">
          <div className="flex items-center gap-1.5 text-gray-500 dark:text-gray-400">
            <Calendar className="h-4 w-4" />
            {goal.target_date ? format(parseISO(goal.target_date), 'MMM d, yyyy') : 'No date'}
          </div>
          <span className={`px-3 py-1 rounded-full uppercase ${
            goal.status === 'ACTIVE' ? 'bg-indigo-50 text-indigo-700 dark:bg-indigo-500/10 dark:text-indigo-400' :
            goal.status === 'COMPLETED' ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400' :
            'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300'
          }`}>
            {goal.status}
          </span>
        </div>
      </div>
    </Link>
  )
}
