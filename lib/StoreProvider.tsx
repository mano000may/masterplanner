'use client'

import { createContext, useContext, useState, useCallback, useEffect, ReactNode, useMemo } from 'react'
import { Goal, Task, Profile } from '@/types'
import * as store from '@/lib/store'

interface StoreContextValue {
  // Profile
  profile: Profile
  updateProfile: (updates: Partial<Profile>) => void

  // Goals
  goals: Goal[]
  getGoalById: (id: string) => Goal | null
  createGoal: (data: { title: string; description?: string | null; target_date?: string | null }) => Goal
  updateGoal: (id: string, updates: Partial<Goal>) => void
  deleteGoal: (id: string) => void

  // Tasks
  tasks: Task[]
  getTasksByGoalId: (goalId: string) => Task[]
  getTasksByDate: (date: string) => Task[]
  getTasksInRange: (start: string, end: string) => Task[]
  createTask: (data: { goal_id: string; title: string; estimated_minutes: number; difficulty: 'EASY' | 'HARD' }) => Task
  updateTask: (id: string, updates: Partial<Task>) => void
  deleteTask: (id: string) => void
  bulkUpdateTaskSchedule: (updates: { id: string; scheduled_date: string }[]) => void

  // Refresh data from localStorage
  refresh: () => void
}

const StoreContext = createContext<StoreContextValue | null>(null)

export function StoreProvider({ children }: { children: ReactNode }) {
  const [profile, setProfile] = useState<Profile>(store.getProfile)
  const [goals, setGoals] = useState<Goal[]>([])
  const [tasks, setTasks] = useState<Task[]>([])
  const [mounted, setMounted] = useState(false)

  // Load from localStorage on mount
  useEffect(() => {
    setProfile(store.getProfile())
    setGoals(store.getGoals())
    setTasks(store.getTasks())
    setMounted(true)
  }, [])

  const refresh = useCallback(() => {
    setProfile(store.getProfile())
    setGoals(store.getGoals())
    setTasks(store.getTasks())
  }, [])

  const value: StoreContextValue = useMemo(() => ({
    profile,
    updateProfile: (updates) => {
      const updated = store.updateProfile(updates)
      setProfile(updated)
    },

    goals,
    getGoalById: (id) => store.getGoalById(id),
    createGoal: (data) => {
      const goal = store.createGoal(data)
      setGoals(store.getGoals())
      return goal
    },
    updateGoal: (id, updates) => {
      store.updateGoal(id, updates)
      setGoals(store.getGoals())
    },
    deleteGoal: (id) => {
      store.deleteGoal(id)
      setGoals(store.getGoals())
      setTasks(store.getTasks()) // tasks may have been deleted too
    },

    tasks,
    getTasksByGoalId: (goalId) => store.getTasksByGoalId(goalId),
    getTasksByDate: (date) => store.getTasksByDate(date),
    getTasksInRange: (start, end) => store.getTasksInRange(start, end),
    createTask: (data) => {
      const task = store.createTask(data)
      setTasks(store.getTasks())
      return task
    },
    updateTask: (id, updates) => {
      store.updateTask(id, updates)
      setTasks(store.getTasks())
    },
    deleteTask: (id) => {
      store.deleteTask(id)
      setTasks(store.getTasks())
    },
    bulkUpdateTaskSchedule: (updates) => {
      store.bulkUpdateTaskSchedule(updates)
      setTasks(store.getTasks())
    },

    refresh,
  }), [profile, goals, tasks, refresh])

  // Don't render children until mounted (avoids hydration mismatch)
  if (!mounted) {
    return null
  }

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
}

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext)
  if (!ctx) throw new Error('useStore must be used within a StoreProvider')
  return ctx
}
