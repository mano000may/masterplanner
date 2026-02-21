import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { CreateTaskRequest } from '@/types/api.types'
import { classifyTask } from '@/lib/classification'

export async function POST(request: Request) {
  const supabase = await createClient()
  const { data: { user }, error: authError } = await supabase.auth.getUser()

  if (authError || !user) {
    return NextResponse.json({ error: 'UNAUTHORIZED' }, { status: 401 })
  }

  try {
    const body: CreateTaskRequest = await request.json()

    if (!body.title || !body.goal_id || !body.estimated_minutes) {
      return NextResponse.json({ error: 'VALIDATION_FAILED', details: ['Missing required fields'] }, { status: 400 })
    }

    const difficulty = classifyTask(
      { title: body.title, estimated_minutes: body.estimated_minutes },
      body.difficulty_override
    )

    const { data, error } = await supabase
      .from('tasks')
      .insert({
        user_id: user.id,
        goal_id: body.goal_id,
        title: body.title,
        estimated_minutes: body.estimated_minutes,
        difficulty,
      })
      .select()
      .single()

    if (error) throw error

    return NextResponse.json(data, { status: 201 })
  } catch (error) {
    return NextResponse.json({ error: 'INTERNAL_SERVER_ERROR', details: [(error as Error).message] }, { status: 500 })
  }
}

export async function GET(request: Request) {
  const supabase = await createClient()
  const { data: { user }, error: authError } = await supabase.auth.getUser()

  if (authError || !user) {
    return NextResponse.json({ error: 'UNAUTHORIZED' }, { status: 401 })
  }

  const { searchParams } = new URL(request.url)
  const goalId = searchParams.get('goal_id')

  let query = supabase.from('tasks').select('*').eq('user_id', user.id)

  if (goalId) {
    query = query.eq('goal_id', goalId)
  }

  const { data, error } = await query.order('created_at', { ascending: false })

  if (error) {
    return NextResponse.json({ error: 'INTERNAL_SERVER_ERROR', details: [error.message] }, { status: 500 })
  }

  return NextResponse.json(data, { status: 200 })
}
