"use client"

import { useState, useEffect } from "react"
import { Clock } from "lucide-react"

interface CountdownTimerProps {
  targetDate: string
  targetTime: string
}

export function CountdownTimer({ targetDate, targetTime }: CountdownTimerProps) {
  const [timeLeft, setTimeLeft] = useState<{
    days: number
    hours: number
    minutes: number
    seconds: number
    isExpired: boolean
  }>({ days: 0, hours: 0, minutes: 0, seconds: 0, isExpired: false })

  useEffect(() => {
    const calculateTimeLeft = () => {
      const eventDateTime = new Date(`${targetDate}T${targetTime}`)
      const now = new Date()
      const difference = eventDateTime.getTime() - now.getTime()

      if (difference > 0) {
        const days = Math.floor(difference / (1000 * 60 * 60 * 24))
        const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))
        const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60))
        const seconds = Math.floor((difference % (1000 * 60)) / 1000)

        setTimeLeft({ days, hours, minutes, seconds, isExpired: false })
      } else {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0, isExpired: true })
      }
    }

    calculateTimeLeft()
    const timer = setInterval(calculateTimeLeft, 1000)

    return () => clearInterval(timer)
  }, [targetDate, targetTime])

  if (timeLeft.isExpired) {
    return (
      <div className="flex items-center space-x-1 text-xs text-muted-foreground">
        <Clock className="h-3 w-3" />
        <span>Event has passed</span>
      </div>
    )
  }

  const formatTimeUnit = (value: number, unit: string) => {
    if (value === 0) return null
    return `${value}${unit}`
  }

  const timeUnits = [
    formatTimeUnit(timeLeft.days, "d"),
    formatTimeUnit(timeLeft.hours, "h"),
    formatTimeUnit(timeLeft.minutes, "m"),
    formatTimeUnit(timeLeft.seconds, "s"),
  ].filter(Boolean)

  return (
    <div className="flex items-center space-x-1 text-xs text-primary font-medium">
      <Clock className="h-3 w-3" />
      <span>{timeUnits.slice(0, 2).join(" ") || "0s"}</span>
    </div>
  )
}
