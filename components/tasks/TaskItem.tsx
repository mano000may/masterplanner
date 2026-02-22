'use client'

import { Task } from '@/types'
import { DifficultyBadge } from './DifficultyBadge'
import { Clock, CheckCircle2, Circle, Trash2, Edit2 } from 'lucide-react'
import { useState } from 'react'
import { useStore } from '@/lib/StoreProvider'

interface TaskItemProps {
  task: Task
}

export function TaskItem({ task }: TaskItemProps) {
  const { updateTask, deleteTask } = useStore()
  const [isLoading, setIsLoading] = useState(false)
  const [isEditing, setIsEditing] = useState(false)
  const [editTitle, setEditTitle] = useState(task.title)
  const [editMinutes, setEditMinutes] = useState(task.estimated_minutes)
  const [editDifficulty, setEditDifficulty] = useState(task.difficulty)

  const isCompleted = task.status === 'COMPLETED'

  const handleToggle = () => {
    setIsLoading(true)
    try {
      updateTask(task.id, { status: isCompleted ? 'PENDING' : 'COMPLETED' })
    } finally {
      setIsLoading(false)
    }
  }

  const handleSave = () => {
    updateTask(task.id, {
      title: editTitle,
      estimated_minutes: editMinutes,
      difficulty: editDifficulty,
    })
    setIsEditing(false)
  }

  const handleDelete = () => {
    if (confirm('Are you sure you want to delete this task?')) {
      deleteTask(task.id)
    }
  }

  if (isEditing) {
    return (
      <div className="flex flex-col gap-4 rounded-2xl border border-indigo-300/50 dark:border-indigo-700/50 bg-indigo-50/30 dark:bg-indigo-900/10 backdrop-blur-sm p-5 transition-all duration-300 shadow-sm">
        <input
          type="text"
          value={editTitle}
          onChange={(e) => setEditTitle(e.target.value)}
          className="w-full rounded-xl border border-gray-300/50 dark:border-gray-700/50 bg-white/80 dark:bg-gray-800/80 px-4 py-2.5 text-sm font-semibold text-gray-900 dark:text-gray-100 focus:border-indigo-500 focus:ring-indigo-500 transition-colors"
          placeholder="Task title"
        />
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center gap-2 bg-white/50 dark:bg-gray-800/50 px-3 py-1.5 rounded-xl border border-gray-200/50 dark:border-gray-700/50">
            <Clock className="h-4 w-4 text-indigo-500" />
            <input
              type="number"
              value={editMinutes}
              onChange={(e) => setEditMinutes(Number(e.target.value))}
              className="w-16 bg-transparent px-1 py-0.5 text-sm font-bold text-gray-900 dark:text-gray-100 focus:outline-none"
              min="1"
            />
            <span className="text-sm font-medium text-gray-500 dark:text-gray-400">min</span>
          </div>
          <select
            value={editDifficulty}
            onChange={(e) => setEditDifficulty(e.target.value as 'EASY' | 'HARD')}
            className="rounded-xl border border-gray-200/50 dark:border-gray-700/50 bg-white/50 dark:bg-gray-800/50 px-3 py-2 text-sm font-bold text-gray-900 dark:text-gray-100 focus:border-indigo-500 focus:ring-indigo-500 transition-colors"
          >
            <option value="EASY">EASY</option>
            <option value="HARD">HARD</option>
          </select>
        </div>
        <div className="flex justify-end gap-3 mt-2">
          <button
            onClick={() => setIsEditing(false)}
            className="rounded-full px-5 py-2 text-sm font-bold text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            className="rounded-full bg-indigo-600 px-6 py-2 text-sm font-bold text-white hover:bg-indigo-700 shadow-md shadow-indigo-500/20 transition-all"
          >
            Save
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className={`group flex items-center justify-between rounded-2xl border p-4 transition-all duration-300 hover:shadow-md ${isCompleted ? 'bg-gray-50/50 dark:bg-gray-800/30 border-gray-200/50 dark:border-gray-800/50' : 'bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-800 hover:border-indigo-300 dark:hover:border-indigo-700'}`}>
      <div className="flex items-start gap-4 flex-1">
        <button
          onClick={handleToggle}
          disabled={isLoading}
          className="mt-1 text-gray-400 dark:text-gray-500 hover:text-indigo-600 dark:hover:text-indigo-400 disabled:opacity-50 transition-colors"
        >
          {isCompleted ? (
            <CheckCircle2 className="h-6 w-6 text-emerald-500 dark:text-emerald-400" />
          ) : (
            <Circle className="h-6 w-6" />
          )}
        </button>
        <div className="flex-1">
          <h4 className={`text-base font-semibold ${isCompleted ? 'text-gray-500 dark:text-gray-500 line-through' : 'text-gray-900 dark:text-gray-100'}`}>
            {task.title}
          </h4>
          {task.description && (
            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400 line-clamp-2">{task.description}</p>
          )}
          <div className="mt-2 flex items-center gap-3 text-xs text-gray-500 dark:text-gray-400">
            <span className="flex items-center gap-1">
              <Clock className="h-3 w-3" />
              {task.estimated_minutes} min
            </span>
            <DifficultyBadge difficulty={task.difficulty} />
          </div>
        </div>
      </div>
      
      <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
        <button
          onClick={() => setIsEditing(true)}
          className="p-2 text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400 rounded-xl hover:bg-indigo-50 dark:hover:bg-indigo-900/30 transition-colors"
          title="Edit task"
        >
          <Edit2 className="h-4 w-4" />
        </button>
        <button
          onClick={handleDelete}
          className="p-2 text-gray-400 hover:text-red-600 dark:hover:text-red-400 rounded-xl hover:bg-red-50 dark:hover:bg-red-900/30 transition-colors"
          title="Delete task"
        >
          <Trash2 className="h-4 w-4" />
        </button>
      </div>
    </div>
  )
}
