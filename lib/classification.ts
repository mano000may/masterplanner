import { TaskDifficulty } from '@/types'

export interface TaskData {
  title: string
  description?: string | null
  estimated_minutes: number
}

export function classifyTask(task: TaskData, override?: TaskDifficulty): TaskDifficulty {
  if (override) {
    return override
  }

  let score = 0

  // Rule 1: Time-based
  if (task.estimated_minutes >= 120) {
    score += 3
  } else if (task.estimated_minutes >= 60) {
    score += 1
  }

  // Rule 2: Keyword-based (Regex matching)
  const HARD_KEYWORDS = ['research', 'architect', 'design', 'debug', 'refactor', 'learn']
  const EASY_KEYWORDS = ['email', 'read', 'review', 'format', 'send', 'update']

  const titleLower = task.title.toLowerCase()
  
  if (HARD_KEYWORDS.some(keyword => titleLower.includes(keyword))) {
    score += 2
  }
  if (EASY_KEYWORDS.some(keyword => titleLower.includes(keyword))) {
    score -= 1
  }

  // Rule 3: Complexity (Description length/detail)
  if (task.description && task.description.length > 200) {
    score += 1
  }

  // Threshold
  if (score >= 3) {
    return 'HARD'
  } else {
    return 'EASY'
  }
}
