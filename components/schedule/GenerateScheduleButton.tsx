'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/Button'
import { RefreshCw, Loader2 } from 'lucide-react'
import { format, addDays } from 'date-fns'

export function GenerateScheduleButton() {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleGenerate = async () => {
    setIsLoading(true)
    setError(null)

    const today = format(new Date(), 'yyyy-MM-dd')
    const endDate = format(addDays(new Date(), 7), 'yyyy-MM-dd')

    try {
      const res = await fetch('/api/schedule/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          start_date: today,
          end_date: endDate,
        }),
      })

      if (!res.ok) {
        const err = await res.json()
        throw new Error(err.details?.[0] || 'Failed to generate schedule')
      }

      router.refresh()
    } catch (err) {
      setError((err as Error).message)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div>
      {error && (
        <div className="mb-2 rounded-md bg-red-50 p-2 text-sm text-red-700">
          {error}
        </div>
      )}
      <Button onClick={handleGenerate} disabled={isLoading} className="gap-2">
        {isLoading ? (
          <Loader2 className="h-4 w-4 animate-spin" />
        ) : (
          <RefreshCw className="h-4 w-4" />
        )}
        {isLoading ? 'Generating...' : 'Generate Schedule'}
      </Button>
    </div>
  )
}
