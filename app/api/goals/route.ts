import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { CreateGoalRequest } from '@/types/api.types'

export async function POST(request: Request) {
  const supabase = await createClient()
  const { data: { user }, error: authError } = await supabase.auth.getUser()

  if (authError || !user) {
    return NextResponse.json({ error: 'UNAUTHORIZED' }, { status: 401 })
  }

  try {
    const body: CreateGoalRequest = await request.json()

    if (!body.title) {
      return NextResponse.json({ error: 'VALIDATION_FAILED', details: ['Title is required'] }, { status: 400 })
    }

    const { data, error } = await supabase
      .from('goals')
      .insert({
        user_id: user.id,
        title: body.title,
        description: body.description,
        target_date: body.target_date,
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

  const { data, error } = await supabase
    .from('goals')
    .select('*')
    .eq('user_id', user.id)
    .order('created_at', { ascending: false })

  if (error) {
    return NextResponse.json({ error: 'INTERNAL_SERVER_ERROR', details: [error.message] }, { status: 500 })
  }

  return NextResponse.json(data, { status: 200 })
}
