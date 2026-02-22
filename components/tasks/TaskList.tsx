'use client'

import { Task } from '@/types'
import { TaskItem } from './TaskItem'

interface TaskListProps {
  tasks: Task[]
}

export function TaskList({ tasks }: TaskListProps) {
  if (tasks.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-gray-300/50 dark:border-gray-700/50 bg-white/30 dark:bg-gray-900/30 backdrop-blur-sm p-12 text-center transition-colors">
        <div className="h-12 w-12 rounded-full bg-indigo-50 dark:bg-indigo-500/10 flex items-center justify-center mb-3">
          <span className="text-xl">✨</span>
        </div>
        <h3 className="text-lg font-bold text-gray-900 dark:text-white">All clear!</h3>
        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">No tasks found for this view.</p>
      </div>
    )
  }

  return (
    <div className="space-y-3">
      {tasks.map((task) => (
        <TaskItem key={task.id} task={task} />
      ))}
    </div>
  )
}
