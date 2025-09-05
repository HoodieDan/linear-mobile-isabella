import React, { useState } from "react";
import { motion } from "framer-motion";
import { PlusCircle, MoreHorizontal } from "lucide-react";
import { ScrollArea } from "./ui/scroll-area";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import TaskCard from "./TaskCard";

interface Task {
  id: string;
  title: string;
  assignee?: {
    name: string;
    avatar: string;
  };
  priority: "low" | "medium" | "high";
  labels?: string[];
}

interface Column {
  id: string;
  title: string;
  tasks: Task[];
  color: string;
}

interface KanbanBoardProps {
  columns?: Column[];
  onTaskMove?: (
    taskId: string,
    sourceColumnId: string,
    targetColumnId: string,
  ) => void;
  onTaskClick?: (taskId: string) => void;
  onAddTask?: (columnId: string) => void;
}

const KanbanBoard: React.FC<KanbanBoardProps> = ({
  columns = defaultColumns,
  onTaskMove,
  onTaskClick,
  onAddTask,
}) => {
  const [draggingTaskId, setDraggingTaskId] = useState<string | null>(null);
  const [activeColumnId, setActiveColumnId] = useState<string | null>(null);

  const handleDragStart = (taskId: string, columnId: string) => {
    setDraggingTaskId(taskId);
    setActiveColumnId(columnId);
  };

  const handleDragOver = (e: React.DragEvent, columnId: string) => {
    e.preventDefault();
    if (activeColumnId !== columnId) {
      setActiveColumnId(columnId);
    }
  };

  const handleDrop = (e: React.DragEvent, columnId: string) => {
    e.preventDefault();
    if (draggingTaskId && activeColumnId && activeColumnId !== columnId) {
      onTaskMove?.(draggingTaskId, activeColumnId, columnId);
      // In a real app, you would update the state here or call an API
    }
    setDraggingTaskId(null);
    setActiveColumnId(null);
  };

  const handleDragEnd = () => {
    setDraggingTaskId(null);
    setActiveColumnId(null);
  };

  return (
    <div className="flex flex-col h-full w-full bg-background">
      {/* Horizontal scrolling container for columns */}
      <div className="flex-1 overflow-x-auto overflow-y-hidden">
        <div
          className="flex gap-4 p-4 h-full"
          style={{ minWidth: `${columns.length * 280}px` }}
        >
          {columns.map((column) => (
            <div
              key={column.id}
              className="flex-shrink-0 w-72 flex flex-col"
              onDragOver={(e) => handleDragOver(e, column.id)}
              onDrop={(e) => handleDrop(e, column.id)}
            >
              {/* Column header */}
              <div className="flex items-center justify-between mb-3 px-1">
                <div className="flex items-center gap-2">
                  <div
                    className="w-2 h-2 rounded-full"
                    style={{ backgroundColor: column.color }}
                  />
                  <h3 className="text-sm font-medium text-foreground">
                    {column.title}
                  </h3>
                  <span className="text-xs text-muted-foreground bg-muted px-1.5 py-0.5 rounded">
                    {column.tasks.length}
                  </span>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-6 w-6 hover:bg-accent"
                >
                  <MoreHorizontal className="h-3 w-3" />
                </Button>
              </div>

              {/* Scrollable task list within column */}
              <ScrollArea className="flex-1 pr-2">
                <div className="space-y-2 pb-4">
                  {column.tasks.map((task) => (
                    <motion.div
                      key={task.id}
                      layoutId={task.id}
                      draggable
                      onDragStart={() => handleDragStart(task.id, column.id)}
                      onDragEnd={handleDragEnd}
                      onClick={() => onTaskClick?.(task.id)}
                      className={`${draggingTaskId === task.id ? "opacity-50" : "opacity-100"}`}
                    >
                      <TaskCard
                        title={task.title}
                        assignee={task.assignee}
                        priority={task.priority}
                        labels={task.labels}
                      />
                    </motion.div>
                  ))}
                </div>
              </ScrollArea>

              {/* Add task button */}
              <div className="mt-2 px-1">
                <Button
                  variant="ghost"
                  className="w-full text-muted-foreground text-xs justify-start hover:bg-accent hover:text-accent-foreground transition-colors h-8"
                  onClick={() => onAddTask?.(column.id)}
                >
                  <PlusCircle className="h-3 w-3 mr-2" />
                  Add task
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// Default data for demonstration
const defaultColumns: Column[] = [
  {
    id: "todo",
    title: "To Do",
    color: "#5E6AD2",
    tasks: [
      {
        id: "t1",
        title: "Research user needs for mobile app",
        assignee: {
          name: "Alex Kim",
          avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Alex",
        },
        priority: "high",
        labels: ["Research"],
      },
      {
        id: "t2",
        title: "Create wireframes for onboarding flow",
        assignee: {
          name: "Jamie Lee",
          avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Jamie",
        },
        priority: "medium",
        labels: ["Design"],
      },
      {
        id: "t3",
        title: "Review competitor apps",
        priority: "low",
      },
    ],
  },
  {
    id: "in-progress",
    title: "In Progress",
    color: "#F2994A",
    tasks: [
      {
        id: "t4",
        title: "Implement authentication flow",
        assignee: {
          name: "Morgan Chen",
          avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Morgan",
        },
        priority: "high",
        labels: ["Development"],
      },
      {
        id: "t5",
        title: "Design system component library",
        assignee: {
          name: "Taylor Swift",
          avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Taylor",
        },
        priority: "medium",
        labels: ["Design"],
      },
    ],
  },
  {
    id: "done",
    title: "Done",
    color: "#27AE60",
    tasks: [
      {
        id: "t6",
        title: "Project kickoff meeting",
        assignee: {
          name: "Jordan Patel",
          avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Jordan",
        },
        priority: "medium",
        labels: ["Meeting"],
      },
      {
        id: "t7",
        title: "User research plan",
        assignee: {
          name: "Alex Kim",
          avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Alex",
        },
        priority: "high",
        labels: ["Research"],
      },
    ],
  },
  {
    id: "blocked",
    title: "Blocked",
    color: "#EB5757",
    tasks: [
      {
        id: "t8",
        title: "API integration with backend",
        assignee: {
          name: "Morgan Chen",
          avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Morgan",
        },
        priority: "high",
        labels: ["Development", "Backend"],
      },
    ],
  },
];

export default KanbanBoard;
