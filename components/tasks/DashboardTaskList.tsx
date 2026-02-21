'use client'

import { Task } from '@/types'
import { TaskList } from '@/components/tasks/TaskList'
import { useRouter } from 'next/navigation'

export function DashboardTaskList({ tasks }: { tasks: Task[] }) {
  const router = useRouter()

  const handleToggleStatus = async (taskId: string, newStatus: Task['status']) => {
    await fetch(`/api/tasks/${taskId}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status: newStatus }),
    })
    router.refresh()
  }

  return <TaskList tasks={tasks} onToggleStatus={handleToggleStatus} />
}
