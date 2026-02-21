import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { GenerateScheduleRequest } from '@/types/api.types'
import { generateSchedule } from '@/lib/scheduler'
import { parseISO } from 'date-fns'

export async function POST(request: Request) {
  const supabase = await createClient()
  const { data: { user }, error: authError } = await supabase.auth.getUser()

  if (authError || !user) {
    return NextResponse.json({ error: 'UNAUTHORIZED' }, { status: 401 })
  }

  try {
    const body: GenerateScheduleRequest = await request.json()

    if (!body.start_date || !body.end_date) {
      return NextResponse.json({ error: 'VALIDATION_FAILED', details: ['Start and end dates are required'] }, { status: 400 })
    }

    // Fetch user profile
    const { data: profile, error: profileError } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', user.id)
      .single()

    if (profileError || !profile) {
      return NextResponse.json({ error: 'PROFILE_NOT_FOUND' }, { status: 404 })
    }

    // Fetch pending tasks
    const { data: tasks, error: tasksError } = await supabase
      .from('tasks')
      .select('*')
      .eq('user_id', user.id)
      .eq('status', 'PENDING')
      .is('scheduled_date', null)

    if (tasksError) {
      throw tasksError
    }

    const startDate = parseISO(body.start_date)
    const endDate = parseISO(body.end_date)

    const scheduleResult = generateSchedule(tasks, profile, startDate, endDate)

    // Update tasks in database
    const updates = []
    const scheduledTasksResponse = []

    for (const [date, stats] of Object.entries(scheduleResult.scheduledTasks)) {
      for (const task of stats.tasks) {
        updates.push(
          supabase
            .from('tasks')
            .update({ scheduled_date: date })
            .eq('id', task.id)
        )
        scheduledTasksResponse.push({
          task_id: task.id,
          scheduled_date: date,
        })
      }
    }

    await Promise.all(updates)

    return NextResponse.json({
      scheduled_tasks: scheduledTasksResponse,
      unschedulable_tasks: scheduleResult.unschedulable.map(t => t.id)
    }, { status: 200 })

  } catch (error) {
    console.error('Schedule Generation Error:', error)
    return NextResponse.json({ error: 'INTERNAL_SERVER_ERROR', details: [(error as Error).message] }, { status: 500 })
  }
}
