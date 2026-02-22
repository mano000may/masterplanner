'use client'

import { Goal, Task, Profile } from '@/types'
import { v4 } from './uuid'

const GOALS_KEY = 'masterplanner_goals'
const TASKS_KEY = 'masterplanner_tasks'
const PROFILE_KEY = 'masterplanner_profile'

// ---------------------
// Helpers
// ---------------------

function read<T>(key: string, fallback: T): T {
  if (typeof window === 'undefined') return fallback
  try {
    const raw = localStorage.getItem(key)
    return raw ? JSON.parse(raw) : fallback
  } catch {
    return fallback
  }
}

function write<T>(key: string, value: T): void {
  if (typeof window === 'undefined') return
  localStorage.setItem(key, JSON.stringify(value))
}

// ---------------------
// Profile
// ---------------------

const DEFAULT_PROFILE: Profile = {
  id: 'local-user',
  email: 'local@masterplanner.app',
  daily_capacity_minutes: 480,
  max_hard_tasks_per_day: 2,
  created_at: new Date().toISOString(),
}

export function getProfile(): Profile {
  return read<Profile>(PROFILE_KEY, DEFAULT_PROFILE)
}

export function updateProfile(updates: Partial<Profile>): Profile {
  const profile = { ...getProfile(), ...updates }
  write(PROFILE_KEY, profile)
  return profile
}

// ---------------------
// Goals
// ---------------------

export function getGoals(): Goal[] {
  return read<Goal[]>(GOALS_KEY, [])
}

export function getGoalById(id: string): Goal | null {
  return getGoals().find((g) => g.id === id) || null
}

export function createGoal(data: {
  title: string
  description?: string | null
  target_date?: string | null
}): Goal {
  const goals = getGoals()
  const now = new Date().toISOString()
  const goal: Goal = {
    id: v4(),
    user_id: 'local-user',
    title: data.title,
    description: data.description || null,
    target_date: data.target_date || null,
    status: 'ACTIVE',
    created_at: now,
    updated_at: now,
  }
  goals.unshift(goal)
  write(GOALS_KEY, goals)
  return goal
}

export function updateGoal(id: string, updates: Partial<Goal>): Goal | null {
  const goals = getGoals()
  const idx = goals.findIndex((g) => g.id === id)
  if (idx === -1) return null
  goals[idx] = { ...goals[idx], ...updates, updated_at: new Date().toISOString() }
  write(GOALS_KEY, goals)
  return goals[idx]
}

export function deleteGoal(id: string): boolean {
  const goals = getGoals()
  const filtered = goals.filter((g) => g.id !== id)
  if (filtered.length === goals.length) return false
  write(GOALS_KEY, filtered)
  // Also delete associated tasks
  const tasks = getTasks().filter((t) => t.goal_id !== id)
  write(TASKS_KEY, tasks)
  return true
}

// ---------------------
// Tasks
// ---------------------

export function getTasks(): Task[] {
  return read<Task[]>(TASKS_KEY, [])
}

export function getTaskById(id: string): Task | null {
  return getTasks().find((t) => t.id === id) || null
}

export function getTasksByGoalId(goalId: string): Task[] {
  return getTasks().filter((t) => t.goal_id === goalId)
}

export function getTasksByDate(date: string): Task[] {
  return getTasks().filter((t) => t.scheduled_date === date)
}

export function getTasksInRange(startDate: string, endDate: string): Task[] {
  return getTasks().filter(
    (t) => t.scheduled_date && t.scheduled_date >= startDate && t.scheduled_date <= endDate
  )
}

export function getPendingUnscheduledTasks(): Task[] {
  return getTasks().filter((t) => t.status === 'PENDING' && !t.scheduled_date)
}

export function createTask(data: {
  goal_id: string
  title: string
  estimated_minutes: number
  difficulty: 'EASY' | 'HARD'
}): Task {
  const tasks = getTasks()
  const now = new Date().toISOString()
  const task: Task = {
    id: v4(),
    goal_id: data.goal_id,
    user_id: 'local-user',
    title: data.title,
    description: null,
    difficulty: data.difficulty,
    estimated_minutes: data.estimated_minutes,
    scheduled_date: null,
    status: 'PENDING',
    completed_at: null,
    created_at: now,
    updated_at: now,
  }
  tasks.unshift(task)
  write(TASKS_KEY, tasks)
  return task
}

export function updateTask(id: string, updates: Partial<Task>): Task | null {
  const tasks = getTasks()
  const idx = tasks.findIndex((t) => t.id === id)
  if (idx === -1) return null

  // Handle completed_at automatically
  if (updates.status === 'COMPLETED' && !updates.completed_at) {
    updates.completed_at = new Date().toISOString()
  } else if (updates.status && updates.status !== 'COMPLETED') {
    updates.completed_at = null
  }

  tasks[idx] = { ...tasks[idx], ...updates, updated_at: new Date().toISOString() }
  write(TASKS_KEY, tasks)
  return tasks[idx]
}

export function deleteTask(id: string): boolean {
  const tasks = getTasks()
  const filtered = tasks.filter((t) => t.id !== id)
  if (filtered.length === tasks.length) return false
  write(TASKS_KEY, filtered)
  return true
}

export function bulkUpdateTaskSchedule(updates: { id: string; scheduled_date: string }[]): void {
  const tasks = getTasks()
  for (const update of updates) {
    const idx = tasks.findIndex((t) => t.id === update.id)
    if (idx !== -1) {
      tasks[idx] = { ...tasks[idx], scheduled_date: update.scheduled_date, updated_at: new Date().toISOString() }
    }
  }
  write(TASKS_KEY, tasks)
}
