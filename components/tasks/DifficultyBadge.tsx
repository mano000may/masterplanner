import { TaskDifficulty } from '@/types'
import { cn } from '@/lib/utils'

export function DifficultyBadge({ difficulty }: { difficulty: TaskDifficulty }) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-bold tracking-wider uppercase',
        difficulty === 'HARD'
          ? 'bg-red-50 text-red-700 dark:bg-red-500/10 dark:text-red-400'
          : 'bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400'
      )}
    >
      {difficulty}
    </span>
  )
}
