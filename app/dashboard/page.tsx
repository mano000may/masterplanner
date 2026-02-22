'use client'

import { useStore } from '@/lib/StoreProvider'
import { GoalList } from '@/components/goals/GoalList'
import { TaskList } from '@/components/tasks/TaskList'
import { DashboardCalendar } from '@/components/dashboard/DashboardCalendar'
import { format } from 'date-fns'
import Link from 'next/link'
import { Button } from '@/components/ui/Button'
import { Plus, ArrowRight, Sparkles } from 'lucide-react'

export default function DashboardPage() {
  const { goals, tasks, profile } = useStore()

  const activeGoals = goals
    .filter((g) => g.status === 'ACTIVE')
    .slice(0, 3)

  const today = format(new Date(), 'yyyy-MM-dd')
  const todayTasks = tasks.filter((t) => t.scheduled_date === today)
  const completedToday = todayTasks.filter(t => t.status === 'COMPLETED').length
  const progress = todayTasks.length > 0 ? Math.round((completedToday / todayTasks.length) * 100) : 0

  return (
    <div className="space-y-10">
      {/* Hero Section */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-600 via-purple-600 to-fuchsia-700 px-8 py-12 sm:px-12 sm:py-16 shadow-xl">
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay"></div>
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-8">
          <div className="space-y-4 max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/20 px-3 py-1 text-sm font-medium text-white backdrop-blur-md">
              <Sparkles className="h-4 w-4" />
              <span>Welcome back, Planner</span>
            </div>
            <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-white">
              Ready to crush your goals today?
            </h1>
            <p className="text-lg text-indigo-100 max-w-xl">
              You have {todayTasks.length} tasks scheduled for today. Let's make it happen.
            </p>
          </div>
          
          {todayTasks.length > 0 && (
            <div className="flex flex-col items-center justify-center rounded-2xl bg-white/10 backdrop-blur-md p-6 border border-white/20 min-w-[200px]">
              <div className="text-5xl font-black text-white mb-2">{progress}%</div>
              <div className="text-sm font-medium text-indigo-100 uppercase tracking-wider">Daily Progress</div>
              <div className="w-full bg-white/20 rounded-full h-2 mt-4 overflow-hidden">
                <div className="bg-white h-full rounded-full transition-all duration-1000" style={{ width: `${progress}%` }} />
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-8">
          {/* Today's Tasks */}
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
                Today's Focus
              </h2>
              <Link href="/dashboard/schedule" className="text-sm font-medium text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 flex items-center gap-1 transition-colors">
                View Schedule <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="rounded-3xl border border-gray-200/50 dark:border-gray-800/50 bg-white/50 dark:bg-gray-900/50 backdrop-blur-xl p-6 shadow-sm">
              <TaskList tasks={todayTasks} />
            </div>
          </div>

          {/* Active Goals */}
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Active Goals</h2>
              <Link href="/dashboard/goals/new">
                <Button size="sm" className="gap-1 rounded-full bg-gray-900 dark:bg-white text-white dark:text-gray-900 hover:bg-gray-800 dark:hover:bg-gray-100">
                  <Plus className="h-4 w-4" /> New Goal
                </Button>
              </Link>
            </div>
            <GoalList goals={activeGoals} />
          </div>
        </div>

        <div className="space-y-8">
          {/* Calendar Widget */}
          <DashboardCalendar tasks={tasks} />
          
          {/* Quick Stats */}
          <div className="rounded-3xl border border-gray-200/50 dark:border-gray-800/50 bg-white/50 dark:bg-gray-900/50 backdrop-blur-xl p-6 shadow-sm space-y-4">
            <h3 className="font-bold text-gray-900 dark:text-white">Weekly Overview</h3>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-gray-500 dark:text-gray-400 font-medium">Tasks Completed</span>
                <span className="font-bold text-gray-900 dark:text-white">
                  {tasks.filter(t => t.status === 'COMPLETED').length}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-500 dark:text-gray-400 font-medium">Active Goals</span>
                <span className="font-bold text-gray-900 dark:text-white">
                  {goals.filter(g => g.status === 'ACTIVE').length}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-500 dark:text-gray-400 font-medium">Daily Capacity</span>
                <span className="font-bold text-gray-900 dark:text-white">
                  {profile.daily_capacity_minutes / 60} hrs
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
