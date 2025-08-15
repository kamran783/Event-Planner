export interface Task {
  id: string
  title: string
  description: string
  assignedTo: string
  eventId?: string
  completed: boolean
  priority: "low" | "medium" | "high"
  dueDate: string
  createdAt: string
}

export interface TaskList {
  id: string
  name: string
  eventId?: string
  tasks: Task[]
  createdAt: string
}
