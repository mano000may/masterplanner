import { TaskDifficulty } from '@/types'
import { cn } from '@/lib/utils'

export function DifficultyBadge({ difficulty }: { difficulty: TaskDifficulty }) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium',
        difficulty === 'HARD'
          ? 'bg-red-100 text-red-800'
          : 'bg-green-100 text-green-800'
      )}
    >
      {difficulty}
    </span>
  )
}
