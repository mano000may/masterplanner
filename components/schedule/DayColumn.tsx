import { Task } from '@/types'
import { TaskItem } from '@/components/tasks/TaskItem'
import { format, parseISO } from 'date-fns'

interface DayColumnProps {
  date: string
  tasks: Task[]
  onToggleStatus: (taskId: string, newStatus: Task['status']) => Promise<void>
}

export function DayColumn({ date, tasks, onToggleStatus }: DayColumnProps) {
  const totalMinutes = tasks.reduce((acc, task) => acc + task.estimated_minutes, 0)
  const hardCount = tasks.filter(t => t.difficulty === 'HARD').length

  return (
    <div className="flex flex-col rounded-xl border border-gray-200 bg-gray-50/50 p-4 min-w-[300px]">
      <div className="mb-4 flex items-center justify-between border-b border-gray-200 pb-4">
        <div>
          <h3 className="font-semibold text-gray-900">{format(parseISO(date), 'EEEE')}</h3>
          <p className="text-sm text-gray-500">{format(parseISO(date), 'MMM d, yyyy')}</p>
        </div>
        <div className="text-right text-xs text-gray-500">
          <p>{totalMinutes} min total</p>
          <p className={hardCount > 2 ? 'text-red-500 font-medium' : ''}>{hardCount} hard tasks</p>
        </div>
      </div>

      <div className="flex-1 space-y-3 overflow-y-auto">
        {tasks.length === 0 ? (
          <p className="text-center text-sm text-gray-400 py-8">No tasks scheduled</p>
        ) : (
          tasks.map(task => (
            <TaskItem key={task.id} task={task} onToggleStatus={onToggleStatus} />
          ))
        )}
      </div>
    </div>
  )
}
