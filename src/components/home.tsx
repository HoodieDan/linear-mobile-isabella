import React, { useState } from "react";
import KanbanBoard from "./KanbanBoard";
import BottomNavigation from "./BottomNavigation";
// Import default export instead of named export since TaskDetailView is exported as default
import TaskDetailView from "./TaskDetailView";
import InboxScreen from "./InboxScreen";
import SearchScreen from "./SearchScreen";
import MyIssuesScreen from "./MyIssuesScreen";
import { Sheet, SheetContent } from "@/components/ui/sheet";
import { motion } from "framer-motion";

interface Column {
  id: string;
  title: string;
  tasks: Task[];
  color: string;
}

interface KanbanBoardProps {
  tasks?: Task[];
  onTaskClick?: (task: Task) => void;
  onTaskStatusChange?: (
    taskId: string,
    newStatus: "todo" | "in-progress" | "done" | "blocked",
  ) => void;
}

interface Task {
  id: string;
  title: string;
  description?: string;
  status: "todo" | "in-progress" | "done" | "blocked";
  priority: "low" | "medium" | "high";
  assignee?: {
    name: string;
    avatar: string;
  };
  dueDate?: Date;
  labels?: string[];
}

export default function Home() {
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);
  const [isTaskDetailOpen, setIsTaskDetailOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("home");

  // Mock data for initial tasks
  const [tasks, setTasks] = useState<Task[]>([
    {
      id: "1",
      title: "Design Kanban UI",
      description: "Create a clean, minimalist UI for the Kanban board",
      status: "in-progress",
      priority: "high",
      assignee: {
        name: "Alex Johnson",
        avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Alex",
      },
      labels: ["Design", "UI/UX"],
    },
    {
      id: "2",
      title: "Implement drag and drop",
      description:
        "Add drag and drop functionality to move tasks between columns",
      status: "todo",
      priority: "medium",
      assignee: {
        name: "Sam Taylor",
        avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sam",
      },
      labels: ["Development"],
    },
    {
      id: "3",
      title: "Fix navigation bug",
      description: "Fix the navigation issue when switching between tabs",
      status: "blocked",
      priority: "high",
      assignee: {
        name: "Jamie Lee",
        avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Jamie",
      },
      labels: ["Bug", "Critical"],
    },
    {
      id: "4",
      title: "Add user authentication",
      description: "Implement user login and authentication flow",
      status: "done",
      priority: "high",
      assignee: {
        name: "Morgan Chen",
        avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Morgan",
      },
      labels: ["Security", "Backend"],
    },
    {
      id: "5",
      title: "Create onboarding flow",
      description: "Design and implement user onboarding experience",
      status: "todo",
      priority: "low",
      assignee: {
        name: "Alex Johnson",
        avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Alex",
      },
      labels: ["UX", "Onboarding"],
    },
    {
      id: "6",
      title: "Optimize performance",
      description: "Improve app loading speed and overall performance",
      status: "in-progress",
      priority: "medium",
      assignee: {
        name: "Sam Taylor",
        avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sam",
      },
      labels: ["Performance", "Technical"],
    },
  ]);

  const handleTaskClick = (task: Task) => {
    setSelectedTask(task);
    setIsTaskDetailOpen(true);
  };

  const handleTaskUpdate = (updatedTask: Task) => {
    setTasks(
      tasks.map((task) => (task.id === updatedTask.id ? updatedTask : task)),
    );
    setSelectedTask(updatedTask);
  };

  const handleTaskStatusChange = (
    taskId: string,
    newStatus: "todo" | "in-progress" | "done" | "blocked",
  ) => {
    setTasks(
      tasks.map((task) => {
        if (task.id === taskId) {
          return { ...task, status: newStatus };
        }
        return task;
      }),
    );
  };

  const handleCloseTaskDetail = () => {
    setIsTaskDetailOpen(false);
  };

  return (
    <div className="w-[390px] h-[844px] flex flex-col bg-background overflow-hidden mx-auto">
      <header className="flex items-center justify-between px-6 py-4 border-b border-border/50 bg-background/80 backdrop-blur-sm">
        <div className="flex items-center space-x-3">
          <img src="/Vector.png" alt="Tempo Logo" className="w-6 h-6" />
          <h1 className="text-lg font-medium text-foreground">Tempo</h1>
        </div>
        <div className="flex items-center space-x-3">
          <motion.div
            className="w-7 h-7 rounded-full bg-linear-700 border border-border flex items-center justify-center text-foreground hover:bg-linear-600 transition-colors"
            whileTap={{ scale: 0.95 }}
          >
            <span className="text-xs font-medium">AJ</span>
          </motion.div>
        </div>
      </header>

      <main className="flex-1 overflow-hidden">
        {activeTab === "home" && (
          <KanbanBoard
            tasks={tasks}
            onTaskClick={handleTaskClick}
            onTaskStatusChange={handleTaskStatusChange}
          />
        )}

        {activeTab === "inbox" && (
          <div className="absolute inset-0 bg-background">
            <InboxScreen activeTab={activeTab} onTabChange={setActiveTab} />
          </div>
        )}

        {activeTab === "search" && (
          <div className="absolute inset-0 bg-background">
            <SearchScreen activeTab={activeTab} onTabChange={setActiveTab} />
          </div>
        )}

        {activeTab === "my issues" && (
          <div className="absolute inset-0 bg-background">
            <MyIssuesScreen activeTab={activeTab} onTabChange={setActiveTab} />
          </div>
        )}

        {activeTab === "create" && (
          <div className="p-6">
            <h2 className="text-lg font-medium mb-6 text-foreground">Create</h2>
            <div className="space-y-4">
              <div className="p-4 rounded-lg border border-border bg-card">
                <p className="text-sm text-muted-foreground">
                  Create new item (to be implemented)
                </p>
              </div>
            </div>
          </div>
        )}
      </main>

      <Sheet open={isTaskDetailOpen} onOpenChange={setIsTaskDetailOpen}>
        <SheetContent side="bottom" className="h-[90vh] rounded-t-xl p-0">
          {selectedTask && (
            <TaskDetailView
              task={selectedTask}
              onClose={handleCloseTaskDetail}
              onUpdate={handleTaskUpdate}
            />
          )}
        </SheetContent>
      </Sheet>

      {activeTab !== "inbox" && activeTab !== "search" && (
        <BottomNavigation activeTab={activeTab} onTabChange={setActiveTab} />
      )}
    </div>
  );
}
