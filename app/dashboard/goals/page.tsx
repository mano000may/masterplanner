import { createClient } from '@/lib/supabase/server'
import { GoalList } from '@/components/goals/GoalList'
import { Button } from '@/components/ui/Button'
import { Plus } from 'lucide-react'
import Link from 'next/link'

export default async function GoalsPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) return null

  const { data: goals } = await supabase
    .from('goals')
    .select('*')
    .eq('user_id', user.id)
    .order('created_at', { ascending: false })

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Goals</h1>
          <p className="text-sm text-gray-500">Manage your high-level objectives.</p>
        </div>
        <Link href="/dashboard/goals/new">
          <Button className="gap-2">
            <Plus className="h-4 w-4" /> New Goal
          </Button>
        </Link>
      </div>

      <GoalList goals={goals || []} />
    </div>
  )
}
