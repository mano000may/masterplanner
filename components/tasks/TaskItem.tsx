'use client'

import { Task } from '@/types'
import { DifficultyBadge } from './DifficultyBadge'
import { Clock, CheckCircle2, Circle } from 'lucide-react'
import { useState } from 'react'

interface TaskItemProps {
  task: Task
  onToggleStatus: (taskId: string, newStatus: Task['status']) => Promise<void>
}

export function TaskItem({ task, onToggleStatus }: TaskItemProps) {
  const [isLoading, setIsLoading] = useState(false)
  const isCompleted = task.status === 'COMPLETED'

  const handleToggle = async () => {
    setIsLoading(true)
    try {
      await onToggleStatus(task.id, isCompleted ? 'PENDING' : 'COMPLETED')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className={`flex items-center justify-between rounded-lg border p-4 transition-colors ${isCompleted ? 'bg-gray-50 border-gray-200' : 'bg-white border-gray-200 hover:border-blue-300'}`}>
      <div className="flex items-start gap-4">
        <button
          onClick={handleToggle}
          disabled={isLoading}
          className="mt-1 text-gray-400 hover:text-blue-600 disabled:opacity-50"
        >
          {isCompleted ? (
            <CheckCircle2 className="h-5 w-5 text-green-500" />
          ) : (
            <Circle className="h-5 w-5" />
          )}
        </button>
        <div>
          <h4 className={`font-medium ${isCompleted ? 'text-gray-500 line-through' : 'text-gray-900'}`}>
            {task.title}
          </h4>
          {task.description && (
            <p className="mt-1 text-sm text-gray-500 line-clamp-2">{task.description}</p>
          )}
          <div className="mt-2 flex items-center gap-3 text-xs text-gray-500">
            <span className="flex items-center gap-1">
              <Clock className="h-3 w-3" />
              {task.estimated_minutes} min
            </span>
            <DifficultyBadge difficulty={task.difficulty} />
          </div>
        </div>
      </div>
    </div>
  )
}
