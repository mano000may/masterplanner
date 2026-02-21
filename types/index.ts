import { Database } from './database.types'

export type Profile = Database['public']['Tables']['profiles']['Row']
export type Goal = Database['public']['Tables']['goals']['Row']
export type Task = Database['public']['Tables']['tasks']['Row']

export type TaskDifficulty = Database['public']['Enums']['task_difficulty']
export type TaskStatus = Database['public']['Enums']['task_status']
export type GoalStatus = Database['public']['Enums']['goal_status']
