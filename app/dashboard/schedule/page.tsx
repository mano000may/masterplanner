import { createClient } from '@/lib/supabase/server'
import { CalendarView } from '@/components/schedule/CalendarView'
import { GenerateScheduleButton } from '@/components/schedule/GenerateScheduleButton'
import { format, addDays } from 'date-fns'

export default async function SchedulePage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) return null

  const today = format(new Date(), 'yyyy-MM-dd')
  const nextWeek = format(addDays(new Date(), 7), 'yyyy-MM-dd')

  const { data: tasks } = await supabase
    .from('tasks')
    .select('*')
    .eq('user_id', user.id)
    .gte('scheduled_date', today)
    .lte('scheduled_date', nextWeek)
    .order('scheduled_date', { ascending: true })

  return (
    <div className="space-y-8 h-full flex flex-col">
      <div className="flex items-center justify-between shrink-0">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Schedule</h1>
          <p className="text-sm text-gray-500">Your upcoming tasks for the next 7 days.</p>
        </div>
        <GenerateScheduleButton />
      </div>

      <div className="flex-1 min-h-0">
        <CalendarView tasks={tasks || []} />
      </div>
    </div>
  )
}
