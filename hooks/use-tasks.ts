"use client"

import { useState, useEffect } from "react"
import type { Task, TaskList } from "@/types/task"

export function useTasks() {
  const [tasks, setTasks] = useState<Task[]>([])
  const [taskLists, setTaskLists] = useState<TaskList[]>([])

  useEffect(() => {
    const savedTasks = localStorage.getItem("app-tasks")
    const savedTaskLists = localStorage.getItem("app-tasklists")

    if (savedTasks) {
      setTasks(JSON.parse(savedTasks))
    }

    if (savedTaskLists) {
      setTaskLists(JSON.parse(savedTaskLists))
    }
  }, [])

  useEffect(() => {
    localStorage.setItem("app-tasks", JSON.stringify(tasks))
  }, [tasks])

  useEffect(() => {
    localStorage.setItem("app-tasklists", JSON.stringify(taskLists))
  }, [taskLists])

  const addTask = (taskData: Omit<Task, "id" | "createdAt">) => {
    const newTask: Task = {
      ...taskData,
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
    }
    setTasks((prev) => [...prev, newTask])
  }

  const updateTask = (taskId: string, updates: Partial<Task>) => {
    setTasks((prev) => prev.map((task) => (task.id === taskId ? { ...task, ...updates } : task)))
  }

  const deleteTask = (taskId: string) => {
    setTasks((prev) => prev.filter((task) => task.id !== taskId))
  }

  const toggleTaskComplete = (taskId: string) => {
    setTasks((prev) => prev.map((task) => (task.id === taskId ? { ...task, completed: !task.completed } : task)))
  }

  const addTaskList = (listData: Omit<TaskList, "id" | "createdAt" | "tasks">) => {
    const newTaskList: TaskList = {
      ...listData,
      id: crypto.randomUUID(),
      tasks: [],
      createdAt: new Date().toISOString(),
    }
    setTaskLists((prev) => [...prev, newTaskList])
  }

  const deleteTaskList = (listId: string) => {
    setTaskLists((prev) => prev.filter((list) => list.id !== listId))
    // Also delete all tasks in this list
    setTasks((prev) =>
      prev.filter((task) => !taskLists.find((list) => list.id === listId)?.tasks.some((t) => t.id === task.id)),
    )
  }

  const getTasksByEvent = (eventId: string) => {
    return tasks.filter((task) => task.eventId === eventId)
  }

  const getCompletedTasksCount = () => {
    return tasks.filter((task) => task.completed).length
  }

  const getPendingTasksCount = () => {
    return tasks.filter((task) => !task.completed).length
  }

  return {
    tasks,
    taskLists,
    addTask,
    updateTask,
    deleteTask,
    toggleTaskComplete,
    addTaskList,
    deleteTaskList,
    getTasksByEvent,
    getCompletedTasksCount,
    getPendingTasksCount,
  }
}
