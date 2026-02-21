import { TaskDifficulty } from './index'

export interface CreateGoalRequest {
  title: string
  description?: string
  target_date?: string
}

export interface CreateTaskRequest {
  goal_id: string
  title: string
  estimated_minutes: number
  difficulty_override?: TaskDifficulty
}

export interface GenerateScheduleRequest {
  start_date: string
  end_date: string
}

export interface GenerateScheduleResponse {
  scheduled_tasks: {
    task_id: string
    scheduled_date: string
  }[]
  unschedulable_tasks: string[]
}
