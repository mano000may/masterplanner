import { Task } from '@/types'
import { TaskItem } from '@/components/tasks/TaskItem'
import { format, parseISO } from 'date-fns'

interface DayColumnProps {
  date: string
  tasks: Task[]
}

export function DayColumn({ date, tasks }: DayColumnProps) {
  const totalMinutes = tasks.reduce((acc, task) => acc + task.estimated_minutes, 0)
  const hardCount = tasks.filter(t => t.difficulty === 'HARD').length

  return (
    <div className="flex flex-col rounded-3xl border border-gray-200/50 dark:border-gray-800/50 bg-white/40 dark:bg-gray-900/40 backdrop-blur-xl p-5 min-w-[320px] transition-colors shadow-sm">
      <div className="mb-5 flex items-center justify-between border-b border-gray-200/50 dark:border-gray-800/50 pb-4">
        <div>
          <h3 className="text-lg font-bold text-gray-900 dark:text-gray-100">{format(parseISO(date), 'EEEE')}</h3>
          <p className="text-sm font-medium text-indigo-600 dark:text-indigo-400">{format(parseISO(date), 'MMM d, yyyy')}</p>
        </div>
        <div className="text-right text-xs font-medium text-gray-500 dark:text-gray-400 bg-gray-100 dark:bg-gray-800 px-3 py-1.5 rounded-lg">
          <p>{totalMinutes} min</p>
          {hardCount > 0 && <p className={hardCount > 2 ? 'text-red-500 dark:text-red-400' : 'text-orange-500 dark:text-orange-400'}>{hardCount} hard</p>}
        </div>
      </div>

      <div className="flex-1 space-y-3 overflow-y-auto">
        {tasks.length === 0 ? (
          <p className="text-center text-sm text-gray-400 dark:text-gray-500 py-8">No tasks scheduled</p>
        ) : (
          tasks.map(task => (
            <TaskItem key={task.id} task={task} />
          ))
        )}
      </div>
    </div>
  )
}
