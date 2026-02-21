import { classifyTask } from './classification'
import { TaskDifficulty } from '@/types'

export interface BreakdownTask {
  title: string
  estimated_minutes: number
  suggested_difficulty: TaskDifficulty
}

export interface BreakdownResult {
  tasks: BreakdownTask[]
}

/**
 * Rule-based milestone templates keyed by detected goal category.
 * Each template returns a set of actionable tasks.
 */
const TEMPLATES: Record<string, (goalTitle: string) => BreakdownTask[]> = {
  learning: (title) => [
    { title: `Research fundamentals of ${title}`, estimated_minutes: 60, suggested_difficulty: 'HARD' },
    { title: `Gather learning resources`, estimated_minutes: 30, suggested_difficulty: 'EASY' },
    { title: `Study core concepts`, estimated_minutes: 90, suggested_difficulty: 'HARD' },
    { title: `Practice with exercises`, estimated_minutes: 60, suggested_difficulty: 'HARD' },
    { title: `Review and summarize notes`, estimated_minutes: 30, suggested_difficulty: 'EASY' },
  ],
  building: (title) => [
    { title: `Define requirements for ${title}`, estimated_minutes: 45, suggested_difficulty: 'EASY' },
    { title: `Design architecture / plan`, estimated_minutes: 60, suggested_difficulty: 'HARD' },
    { title: `Set up project structure`, estimated_minutes: 30, suggested_difficulty: 'EASY' },
    { title: `Implement core functionality`, estimated_minutes: 120, suggested_difficulty: 'HARD' },
    { title: `Write tests and validate`, estimated_minutes: 60, suggested_difficulty: 'HARD' },
    { title: `Review and polish`, estimated_minutes: 30, suggested_difficulty: 'EASY' },
  ],
  writing: (title) => [
    { title: `Outline structure for ${title}`, estimated_minutes: 30, suggested_difficulty: 'EASY' },
    { title: `Research and gather references`, estimated_minutes: 45, suggested_difficulty: 'EASY' },
    { title: `Write first draft`, estimated_minutes: 90, suggested_difficulty: 'HARD' },
    { title: `Edit and revise`, estimated_minutes: 60, suggested_difficulty: 'HARD' },
    { title: `Final proofread`, estimated_minutes: 30, suggested_difficulty: 'EASY' },
  ],
  planning: (title) => [
    { title: `Define objectives for ${title}`, estimated_minutes: 30, suggested_difficulty: 'EASY' },
    { title: `Break down into milestones`, estimated_minutes: 45, suggested_difficulty: 'HARD' },
    { title: `Assign timelines and priorities`, estimated_minutes: 30, suggested_difficulty: 'EASY' },
    { title: `Identify risks and dependencies`, estimated_minutes: 45, suggested_difficulty: 'HARD' },
    { title: `Create action checklist`, estimated_minutes: 30, suggested_difficulty: 'EASY' },
  ],
  generic: (title) => [
    { title: `Define scope for ${title}`, estimated_minutes: 30, suggested_difficulty: 'EASY' },
    { title: `Research and gather information`, estimated_minutes: 45, suggested_difficulty: 'EASY' },
    { title: `Execute primary work`, estimated_minutes: 90, suggested_difficulty: 'HARD' },
    { title: `Review progress`, estimated_minutes: 30, suggested_difficulty: 'EASY' },
    { title: `Finalize and wrap up`, estimated_minutes: 30, suggested_difficulty: 'EASY' },
  ],
}

const CATEGORY_KEYWORDS: Record<string, string[]> = {
  learning: ['learn', 'study', 'course', 'tutorial', 'master', 'understand', 'education', 'training'],
  building: ['build', 'create', 'develop', 'implement', 'code', 'app', 'website', 'project', 'tool', 'system', 'software'],
  writing: ['write', 'blog', 'article', 'essay', 'document', 'report', 'book', 'publish', 'content'],
  planning: ['plan', 'organize', 'strategy', 'roadmap', 'prepare', 'launch', 'event', 'schedule'],
}

function detectCategory(title: string, description: string): string {
  const text = `${title} ${description}`.toLowerCase()

  let bestCategory = 'generic'
  let bestScore = 0

  for (const [category, keywords] of Object.entries(CATEGORY_KEYWORDS)) {
    const score = keywords.filter((kw) => text.includes(kw)).length
    if (score > bestScore) {
      bestScore = score
      bestCategory = category
    }
  }

  return bestCategory
}

/**
 * Generates a deterministic task breakdown for a goal using keyword-matching
 * and rule-based templates. No external API calls are made.
 */
export function generateBreakdown(goalTitle: string, goalDescription: string): BreakdownResult {
  const category = detectCategory(goalTitle, goalDescription)
  const templateFn = TEMPLATES[category] || TEMPLATES.generic
  const tasks = templateFn(goalTitle)

  // Re-classify each task through the deterministic classifier for consistency
  return {
    tasks: tasks.map((t) => ({
      ...t,
      suggested_difficulty: classifyTask(
        { title: t.title, estimated_minutes: t.estimated_minutes },
        t.suggested_difficulty
      ),
    })),
  }
}
