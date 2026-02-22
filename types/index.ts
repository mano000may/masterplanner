export interface Profile {
  id: string
  email: string
  daily_capacity_minutes: number
  max_hard_tasks_per_day: number
  created_at: string
}

export interface Goal {
  id: string
  user_id: string
  title: string
  description: string | null
  target_date: string | null
  status: 'ACTIVE' | 'COMPLETED' | 'ABANDONED'
  created_at: string
  updated_at: string
}

export interface Task {
  id: string
  goal_id: string
  user_id: string
  title: string
  description: string | null
  difficulty: 'EASY' | 'HARD'
  estimated_minutes: number
  scheduled_date: string | null
  status: 'PENDING' | 'IN_PROGRESS' | 'COMPLETED' | 'CANCELLED'
  completed_at: string | null
  created_at: string
  updated_at: string
}

export type TaskDifficulty = 'EASY' | 'HARD'
export type TaskStatus = 'PENDING' | 'IN_PROGRESS' | 'COMPLETED' | 'CANCELLED'
export type GoalStatus = 'ACTIVE' | 'COMPLETED' | 'ABANDONED'
