"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Calendar,
  Plus,
  Search,
  MapPin,
  Clock,
  Users,
  Edit,
  Trash2,
  Receipt,
  CheckSquare,
  User,
  AlertCircle,
} from "lucide-react"
import { EventForm } from "@/components/event-form"
import { ExpenseForm } from "@/components/expense-form"
import { TaskForm } from "@/components/task-form"
import { CountdownTimer } from "@/components/countdown-timer"
import { useEvents } from "@/hooks/use-events"
import { useExpenses } from "@/hooks/use-expenses"
import { useTasks } from "@/hooks/use-tasks"
import { ThemeToggle } from "@/components/theme-toggle"
import { Footer } from "@/components/footer"
import type { Event } from "@/types/event"
import type { Expense } from "@/types/expense"
import type { Task } from "@/types/task"

export default function DashboardPage() {
  const { events, addEvent, updateEvent, deleteEvent } = useEvents()
  const { expenses, addExpense, updateExpense, deleteExpense, getTotalExpenses } = useExpenses()
  const { tasks, addTask, updateTask, deleteTask, toggleTaskComplete, getCompletedTasksCount, getPendingTasksCount } =
    useTasks()

  const [showEventForm, setShowEventForm] = useState(false)
  const [showExpenseForm, setShowExpenseForm] = useState(false)
  const [showTaskForm, setShowTaskForm] = useState(false)
  const [editingEvent, setEditingEvent] = useState<Event | null>(null)
  const [editingExpense, setEditingExpense] = useState<Expense | null>(null)
  const [editingTask, setEditingTask] = useState<Task | null>(null)
  const [searchTerm, setSearchTerm] = useState("")
  const [filterStatus, setFilterStatus] = useState<"all" | "upcoming" | "past">("all")

  const handleEditEvent = (event: Event) => {
    setEditingEvent(event)
    setShowEventForm(true)
  }

  const handleDeleteEvent = (eventId: string) => {
    if (confirm("Are you sure you want to delete this event?")) {
      deleteEvent(eventId)
    }
  }

  const handleFormSubmit = (eventData: Omit<Event, "id">) => {
    if (editingEvent) {
      updateEvent(editingEvent.id, eventData)
    } else {
      addEvent(eventData)
    }
    setShowEventForm(false)
    setEditingEvent(null)
  }

  const handleFormCancel = () => {
    setShowEventForm(false)
    setEditingEvent(null)
  }

  const handleEditExpense = (expense: Expense) => {
    setEditingExpense(expense)
    setShowExpenseForm(true)
  }

  const handleDeleteExpense = (expenseId: string) => {
    if (confirm("Are you sure you want to delete this expense?")) {
      deleteExpense(expenseId)
    }
  }

  const handleExpenseFormSubmit = (expenseData: Omit<Expense, "id" | "createdAt">) => {
    if (editingExpense) {
      updateExpense(editingExpense.id, expenseData)
    } else {
      addExpense(expenseData)
    }
    setShowExpenseForm(false)
    setEditingExpense(null)
  }

  const handleExpenseFormCancel = () => {
    setShowExpenseForm(false)
    setEditingExpense(null)
  }

  const handleEditTask = (task: Task) => {
    setEditingTask(task)
    setShowTaskForm(true)
  }

  const handleDeleteTask = (taskId: string) => {
    if (confirm("Are you sure you want to delete this task?")) {
      deleteTask(taskId)
    }
  }

  const handleTaskFormSubmit = (taskData: Omit<Task, "id" | "createdAt">) => {
    if (editingTask) {
      updateTask(editingTask.id, taskData)
    } else {
      addTask(taskData)
    }
    setShowTaskForm(false)
    setEditingTask(null)
  }

  const handleTaskFormCancel = () => {
    setShowTaskForm(false)
    setEditingTask(null)
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high":
        return "destructive"
      case "medium":
        return "default"
      case "low":
        return "secondary"
      default:
        return "secondary"
    }
  }

  const getEventStatus = (date: string) => {
    const eventDate = new Date(date)
    const now = new Date()
    return eventDate >= now ? "upcoming" : "past"
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      weekday: "short",
      year: "numeric",
      month: "short",
      day: "numeric",
    })
  }

  const formatTime = (timeString: string) => {
    return new Date(`2000-01-01T${timeString}`).toLocaleTimeString("en-US", {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    })
  }

  const filteredEvents = events.filter((event) => {
    const matchesSearch =
      event.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      event.description.toLowerCase().includes(searchTerm.toLowerCase())

    if (!matchesSearch) return false

    const eventDate = new Date(event.date)
    const now = new Date()

    if (filterStatus === "upcoming") return eventDate >= now
    if (filterStatus === "past") return eventDate < now
    return true
  })

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="border-b bg-background/80 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <Calendar className="h-6 w-6 sm:h-8 sm:w-8 text-primary" />
              <span className="text-xl sm:text-2xl font-bold text-foreground">EventPlanner</span>
            </div>
            <div className="flex items-center space-x-2 sm:space-x-4">
              <ThemeToggle />
              <Button
                onClick={() => setShowTaskForm(true)}
                variant="outline"
                size="sm"
                className="flex items-center space-x-1 sm:space-x-2"
              >
                <CheckSquare className="h-4 w-4" />
                <span className="hidden sm:inline">Add Task</span>
              </Button>
              <Button
                onClick={() => setShowExpenseForm(true)}
                variant="outline"
                size="sm"
                className="flex items-center space-x-1 sm:space-x-2"
              >
                <Receipt className="h-4 w-4" />
                <span className="hidden sm:inline">Add Expense</span>
              </Button>
              <Button
                onClick={() => setShowEventForm(true)}
                size="sm"
                className="flex items-center space-x-1 sm:space-x-2"
              >
                <Plus className="h-4 w-4" />
                <span className="hidden sm:inline">New Event</span>
              </Button>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-8">
        {/* Header */}
        <div className="mb-6 sm:mb-8">
          <h1 className="text-2xl sm:text-3xl font-bold text-foreground mb-2">Event Dashboard</h1>
          <p className="text-sm sm:text-base text-muted-foreground">
            Manage events, track expenses, and organize tasks in one place
          </p>
        </div>

        {/* Tabs for events, expenses, and tasks */}
        <Tabs defaultValue="events" className="space-y-4 sm:space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="events" className="flex items-center space-x-2 text-sm sm:text-base">
              <Calendar className="h-4 w-4" />
              <span>Events</span>
            </TabsTrigger>
            <TabsTrigger value="expenses" className="flex items-center space-x-2 text-sm sm:text-base">
              <Receipt className="h-4 w-4" />
              <span>Expenses</span>
            </TabsTrigger>
            <TabsTrigger value="tasks" className="flex items-center space-x-2 text-sm sm:text-base">
              <CheckSquare className="h-4 w-4" />
              <span>Tasks</span>
            </TabsTrigger>
          </TabsList>

          {/* Events Tab Content */}
          <TabsContent value="events" className="space-y-4 sm:space-y-6">
            {/* Search and Filter */}
            <div className="flex flex-col space-y-3 sm:flex-row sm:space-y-0 sm:gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search events..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
              <div className="flex gap-2 overflow-x-auto pb-2 sm:pb-0">
                <Button
                  variant={filterStatus === "all" ? "default" : "outline"}
                  onClick={() => setFilterStatus("all")}
                  size="sm"
                  className="whitespace-nowrap"
                >
                  All Events
                </Button>
                <Button
                  variant={filterStatus === "upcoming" ? "default" : "outline"}
                  onClick={() => setFilterStatus("upcoming")}
                  size="sm"
                  className="whitespace-nowrap"
                >
                  Upcoming
                </Button>
                <Button
                  variant={filterStatus === "past" ? "default" : "outline"}
                  onClick={() => setFilterStatus("past")}
                  size="sm"
                  className="whitespace-nowrap"
                >
                  Past
                </Button>
              </div>
            </div>

            {/* Events Grid */}
            {filteredEvents.length === 0 ? (
              <Card className="text-center py-8 sm:py-12">
                <CardContent>
                  <Calendar className="h-12 w-12 sm:h-16 sm:w-16 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-base sm:text-lg font-semibold mb-2">No events found</h3>
                  <p className="text-sm sm:text-base text-muted-foreground mb-4 px-4">
                    {searchTerm || filterStatus !== "all"
                      ? "Try adjusting your search or filter criteria"
                      : "Get started by creating your first event"}
                  </p>
                  {!searchTerm && filterStatus === "all" && (
                    <Button onClick={() => setShowEventForm(true)} size="sm">
                      <Plus className="h-4 w-4 mr-2" />
                      Create Event
                    </Button>
                  )}
                </CardContent>
              </Card>
            ) : (
              <div className="grid gap-4 sm:gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {filteredEvents.map((event) => (
                  <Card key={event.id} className="hover:shadow-lg transition-shadow">
                    <CardHeader className="pb-3">
                      <div className="flex justify-between items-start">
                        <div className="flex-1 min-w-0">
                          <CardTitle className="text-base sm:text-lg mb-2 truncate">{event.title}</CardTitle>
                          <div className="flex items-center justify-between mb-2">
                            <Badge variant={getEventStatus(event.date) === "upcoming" ? "default" : "secondary"}>
                              {getEventStatus(event.date)}
                            </Badge>
                            {getEventStatus(event.date) === "upcoming" && (
                              <CountdownTimer targetDate={event.date} targetTime={event.time} />
                            )}
                          </div>
                        </div>
                        <div className="flex space-x-1 ml-2">
                          <Button variant="ghost" size="sm" onClick={() => handleEditEvent(event)}>
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="sm" onClick={() => handleDeleteEvent(event.id)}>
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="pt-0">
                      <CardDescription className="mb-4 text-sm line-clamp-2">{event.description}</CardDescription>
                      <div className="space-y-2 text-xs sm:text-sm">
                        <div className="flex items-center space-x-2 text-muted-foreground">
                          <Calendar className="h-3 w-3 sm:h-4 sm:w-4 flex-shrink-0" />
                          <span className="truncate">{formatDate(event.date)}</span>
                        </div>
                        <div className="flex items-center space-x-2 text-muted-foreground">
                          <Clock className="h-3 w-3 sm:h-4 sm:w-4 flex-shrink-0" />
                          <span>{formatTime(event.time)}</span>
                        </div>
                        <div className="flex items-center space-x-2 text-muted-foreground">
                          <MapPin className="h-3 w-3 sm:h-4 sm:w-4 flex-shrink-0" />
                          <span className="truncate">{event.location}</span>
                        </div>
                        <div className="flex items-center space-x-2 text-muted-foreground">
                          <Users className="h-3 w-3 sm:h-4 sm:w-4 flex-shrink-0" />
                          <span>{event.attendees} attendees</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </TabsContent>

          {/* Expenses Tab Content */}
          <TabsContent value="expenses" className="space-y-4 sm:space-y-6">
            <div className="flex flex-col space-y-4 sm:flex-row sm:justify-between sm:items-center sm:space-y-0">
              <div>
                <h2 className="text-xl sm:text-2xl font-bold">Expense Tracker</h2>
                <p className="text-sm sm:text-base text-muted-foreground">Track all your event-related expenses</p>
              </div>
              <div className="flex gap-4">
                <Button onClick={() => setShowExpenseForm(true)} size="sm" className="flex items-center space-x-2">
                  <Plus className="h-4 w-4" />
                  <span>Add Expense</span>
                </Button>
                <Card className="px-3 py-2 sm:px-4">
                  <div className="text-center">
                    <p className="text-xs sm:text-sm text-muted-foreground">Total Expenses</p>
                    <p className="text-xl sm:text-2xl font-bold text-primary">₹{getTotalExpenses().toLocaleString()}</p>
                  </div>
                </Card>
              </div>
            </div>

            {expenses.length === 0 ? (
              <Card className="text-center py-8 sm:py-12">
                <CardContent>
                  <Receipt className="h-12 w-12 sm:h-16 sm:w-16 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-base sm:text-lg font-semibold mb-2">No expenses recorded</h3>
                  <p className="text-sm sm:text-base text-muted-foreground mb-4">Start tracking your event expenses</p>
                  <Button onClick={() => setShowExpenseForm(true)} size="sm">
                    <Plus className="h-4 w-4 mr-2" />
                    Add Expense
                  </Button>
                </CardContent>
              </Card>
            ) : (
              <Card>
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead className="min-w-[120px]">Description</TableHead>
                        <TableHead className="min-w-[100px]">Category</TableHead>
                        <TableHead className="min-w-[100px]">Date</TableHead>
                        <TableHead className="text-right min-w-[80px]">Amount</TableHead>
                        <TableHead className="text-right min-w-[80px]">Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {expenses.map((expense) => (
                        <TableRow key={expense.id}>
                          <TableCell className="font-medium">{expense.description}</TableCell>
                          <TableCell>
                            <Badge variant="outline" className="text-xs">
                              {expense.category}
                            </Badge>
                          </TableCell>
                          <TableCell className="text-sm">{formatDate(expense.date)}</TableCell>
                          <TableCell className="text-right font-medium">₹{expense.amount.toLocaleString()}</TableCell>
                          <TableCell className="text-right">
                            <div className="flex justify-end space-x-1">
                              <Button variant="ghost" size="sm" onClick={() => handleEditExpense(expense)}>
                                <Edit className="h-4 w-4" />
                              </Button>
                              <Button variant="ghost" size="sm" onClick={() => handleDeleteExpense(expense.id)}>
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </Card>
            )}
          </TabsContent>

          {/* Tasks Tab Content */}
          <TabsContent value="tasks" className="space-y-4 sm:space-y-6">
            <div className="flex flex-col space-y-4 sm:flex-row sm:justify-between sm:items-center sm:space-y-0">
              <div>
                <h2 className="text-xl sm:text-2xl font-bold">Task & Checklist Management</h2>
                <p className="text-sm sm:text-base text-muted-foreground">
                  Organize tasks and assign them to team members
                </p>
              </div>
              <div className="flex gap-4">
                <Button onClick={() => setShowTaskForm(true)} size="sm" className="flex items-center space-x-2">
                  <Plus className="h-4 w-4" />
                  <span>Add Task</span>
                </Button>
                <Card className="px-3 py-2 sm:px-4">
                  <div className="text-center">
                    <p className="text-xs sm:text-sm text-muted-foreground">Completed</p>
                    <p className="text-xl sm:text-2xl font-bold text-green-600">{getCompletedTasksCount()}</p>
                  </div>
                </Card>
                <Card className="px-3 py-2 sm:px-4">
                  <div className="text-center">
                    <p className="text-xs sm:text-sm text-muted-foreground">Pending</p>
                    <p className="text-xl sm:text-2xl font-bold text-orange-600">{getPendingTasksCount()}</p>
                  </div>
                </Card>
              </div>
            </div>

            {tasks.length === 0 ? (
              <Card className="text-center py-8 sm:py-12">
                <CardContent>
                  <CheckSquare className="h-12 w-12 sm:h-16 sm:w-16 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-base sm:text-lg font-semibold mb-2">No tasks created</h3>
                  <p className="text-sm sm:text-base text-muted-foreground mb-4">Start organizing your event tasks</p>
                  <Button onClick={() => setShowTaskForm(true)} size="sm">
                    <Plus className="h-4 w-4 mr-2" />
                    Create Task
                  </Button>
                </CardContent>
              </Card>
            ) : (
              <Card>
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead className="w-12">Done</TableHead>
                        <TableHead className="min-w-[150px]">Task</TableHead>
                        <TableHead className="min-w-[120px]">Assigned To</TableHead>
                        <TableHead className="min-w-[100px]">Priority</TableHead>
                        <TableHead className="min-w-[100px]">Due Date</TableHead>
                        <TableHead className="min-w-[120px]">Related Event</TableHead>
                        <TableHead className="text-right min-w-[80px]">Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {tasks.map((task) => {
                        const relatedEvent = events.find((e) => e.id === task.eventId)
                        return (
                          <TableRow key={task.id} className={task.completed ? "opacity-60" : ""}>
                            <TableCell>
                              <Checkbox checked={task.completed} onCheckedChange={() => toggleTaskComplete(task.id)} />
                            </TableCell>
                            <TableCell>
                              <div>
                                <p className={`font-medium ${task.completed ? "line-through" : ""}`}>{task.title}</p>
                                {task.description && (
                                  <p className="text-sm text-muted-foreground line-clamp-1">{task.description}</p>
                                )}
                              </div>
                            </TableCell>
                            <TableCell>
                              <div className="flex items-center space-x-2">
                                <User className="h-4 w-4 text-muted-foreground" />
                                <span className="text-sm">{task.assignedTo}</span>
                              </div>
                            </TableCell>
                            <TableCell>
                              <Badge variant={getPriorityColor(task.priority)} className="text-xs">
                                {task.priority}
                              </Badge>
                            </TableCell>
                            <TableCell className="text-sm">
                              <div className="flex items-center space-x-1">
                                {new Date(task.dueDate) < new Date() && !task.completed && (
                                  <AlertCircle className="h-4 w-4 text-red-500" />
                                )}
                                <span>{formatDate(task.dueDate)}</span>
                              </div>
                            </TableCell>
                            <TableCell className="text-sm">
                              {relatedEvent ? (
                                <Badge variant="outline" className="text-xs">
                                  {relatedEvent.title}
                                </Badge>
                              ) : (
                                <span className="text-muted-foreground">-</span>
                              )}
                            </TableCell>
                            <TableCell className="text-right">
                              <div className="flex justify-end space-x-1">
                                <Button variant="ghost" size="sm" onClick={() => handleEditTask(task)}>
                                  <Edit className="h-4 w-4" />
                                </Button>
                                <Button variant="ghost" size="sm" onClick={() => handleDeleteTask(task.id)}>
                                  <Trash2 className="h-4 w-4" />
                                </Button>
                              </div>
                            </TableCell>
                          </TableRow>
                        )
                      })}
                    </TableBody>
                  </Table>
                </div>
              </Card>
            )}
          </TabsContent>
        </Tabs>
      </div>

      {/* Event Form Modal */}
      {showEventForm && <EventForm event={editingEvent} onSubmit={handleFormSubmit} onCancel={handleFormCancel} />}

      {/* Expense Form Modal */}
      {showExpenseForm && (
        <ExpenseForm expense={editingExpense} onSubmit={handleExpenseFormSubmit} onCancel={handleExpenseFormCancel} />
      )}

      {/* Task Form Modal */}
      {showTaskForm && <TaskForm task={editingTask} onSubmit={handleTaskFormSubmit} onCancel={handleTaskFormCancel} />}

      <Footer />
    </div>
  )
}
