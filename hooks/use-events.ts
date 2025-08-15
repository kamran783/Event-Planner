"use client"

import { useState, useEffect } from "react"
import type { Event } from "@/types/event"

const STORAGE_KEY = "app-events"

// Sample events for demo
// const sampleEvents: Event[] = [
//   {
//     id: "1",
//     title: "Team Building Workshop",
//     description: "A fun team building session to improve collaboration and communication among team members.",
//     date: "2024-12-20",
//     time: "10:00",
//     location: "Conference Room A",
//     attendees: 25,
//   },
//   {
//     id: "2",
//     title: "Product Launch Event",
//     description: "Official launch event for our new product line with presentations and networking.",
//     date: "2024-12-25",
//     time: "14:00",
//     location: "Grand Ballroom, Hilton Hotel",
//     attendees: 150,
//   },
//   {
//     id: "3",
//     title: "Quarterly Review Meeting",
//     description: "Review of Q4 performance and planning for the upcoming quarter.",
//     date: "2024-11-15",
//     time: "09:00",
//     location: "Boardroom",
//     attendees: 12,
//   },
// ]

export function useEvents() {
  const [events, setEvents] = useState<Event[]>([])

  // Load events from localStorage on mount
  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored) {
      try {
        setEvents(JSON.parse(stored))
      } catch {
        setEvents([])
      }
    }
  }, [])

  // Save events to localStorage whenever events change
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(events))
  }, [events])

  const addEvent = (eventData: Omit<Event, "id">) => {
    const newEvent: Event = {
      ...eventData,
      id: Date.now().toString(),
    }
    setEvents((prev) => [...prev, newEvent])
  }

  const updateEvent = (id: string, eventData: Omit<Event, "id">) => {
    setEvents((prev) => prev.map((event) => (event.id === id ? { ...eventData, id } : event)))
  }

  const deleteEvent = (id: string) => {
    setEvents((prev) => prev.filter((event) => event.id !== id))
  }

  return {
    events,
    addEvent,
    updateEvent,
    deleteEvent,
  }
}
