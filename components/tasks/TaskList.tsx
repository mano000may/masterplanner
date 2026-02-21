'use client'

import { Task } from '@/types'
import { TaskItem } from './TaskItem'

interface TaskListProps {
  tasks: Task[]
  onToggleStatus: (taskId: string, newStatus: Task['status']) => Promise<void>
}

export function TaskList({ tasks, onToggleStatus }: TaskListProps) {
  if (tasks.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-lg border border-dashed border-gray-300 p-8 text-center">
        <p className="text-sm text-gray-500">No tasks found.</p>
      </div>
    )
  }

  return (
    <div className="space-y-3">
      {tasks.map((task) => (
        <TaskItem key={task.id} task={task} onToggleStatus={onToggleStatus} />
      ))}
    </div>
  )
}
