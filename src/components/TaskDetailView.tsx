import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from "@/components/ui/sheet";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Calendar } from "lucide-react";
import { format } from "date-fns";

interface Comment {
  id: string;
  author: {
    name: string;
    avatar: string;
  };
  content: string;
  timestamp: Date;
}

interface TaskDetailViewProps {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  task?: {
    id: string;
    title: string;
    description: string;
    status: "todo" | "in-progress" | "done" | "blocked";
    priority: "low" | "medium" | "high";
    assignee?: {
      name: string;
      avatar: string;
    };
    dueDate?: Date;
    labels?: string[];
    comments?: Comment[];
  };
}

const TaskDetailView: React.FC<TaskDetailViewProps> = ({
  open = true,
  onOpenChange = () => {},
  task = {
    id: "task-1",
    title: "Implement authentication flow",
    description:
      "Create login, signup, and password reset screens with proper validation and error handling.",
    status: "in-progress",
    priority: "high",
    assignee: {
      name: "Alex Johnson",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Alex",
    },
    dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days from now
    labels: ["Frontend", "UI/UX"],
    comments: [
      {
        id: "comment-1",
        author: {
          name: "Taylor Swift",
          avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Taylor",
        },
        content:
          "I suggest using a third-party auth provider to speed up implementation.",
        timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000), // 2 days ago
      },
      {
        id: "comment-2",
        author: {
          name: "Alex Johnson",
          avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Alex",
        },
        content: "Good idea. I will look into Firebase Auth and Auth0 options.",
        timestamp: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000), // 1 day ago
      },
    ],
  },
}) => {
  const [newComment, setNewComment] = useState("");
  const [editMode, setEditMode] = useState(false);
  const [editedTask, setEditedTask] = useState(task);

  const handleStatusChange = (value: string) => {
    setEditedTask({
      ...editedTask,
      status: value as "todo" | "in-progress" | "done" | "blocked",
    });
  };

  const handlePriorityChange = (value: string) => {
    setEditedTask({
      ...editedTask,
      priority: value as "low" | "medium" | "high",
    });
  };

  const handleDescriptionChange = (
    e: React.ChangeEvent<HTMLTextAreaElement>,
  ) => {
    setEditedTask({
      ...editedTask,
      description: e.target.value,
    });
  };

  const handleCommentSubmit = () => {
    if (!newComment.trim()) return;

    // In a real app, you would send this to your backend
    console.log("New comment:", newComment);
    setNewComment("");
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high":
        return "bg-red-500";
      case "medium":
        return "bg-yellow-500";
      case "low":
        return "bg-green-500";
      default:
        return "bg-gray-500";
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "todo":
        return "bg-gray-200 text-gray-800";
      case "in-progress":
        return "bg-blue-100 text-blue-800";
      case "done":
        return "bg-green-100 text-green-800";
      case "blocked":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-200 text-gray-800";
    }
  };

  const formatStatusLabel = (status: string) => {
    switch (status) {
      case "todo":
        return "To Do";
      case "in-progress":
        return "In Progress";
      case "done":
        return "Done";
      case "blocked":
        return "Blocked";
      default:
        return status;
    }
  };

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        side="bottom"
        className="h-[90vh] sm:h-[85vh] rounded-t-xl overflow-hidden bg-background p-0"
      >
        <div className="flex flex-col h-full bg-background">
          {/* Header */}
          <div className="sticky top-0 z-10 bg-background/80 backdrop-blur-sm p-6 border-b border-border/50">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center space-x-3">
                <div
                  className={`w-3 h-3 rounded-full ${getPriorityColor(editedTask.priority)}`}
                />
                <Badge
                  variant="secondary"
                  className={`${getStatusColor(editedTask.status)} border-0`}
                >
                  {formatStatusLabel(editedTask.status)}
                </Badge>
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setEditMode(!editMode)}
                className="hover:bg-accent"
              >
                {editMode ? "Done" : "Edit"}
              </Button>
            </div>
            <h2 className="text-xl font-semibold text-foreground">
              {editedTask.title}
            </h2>
          </div>

          {/* Scrollable content */}
          <div className="flex-1 overflow-y-auto p-6">
            {/* Task details section */}
            <div className="space-y-6">
              {/* Description */}
              <div>
                <h3 className="text-sm font-medium text-muted-foreground mb-3">
                  Description
                </h3>
                {editMode ? (
                  <Textarea
                    value={editedTask.description}
                    onChange={handleDescriptionChange}
                    className="min-h-[100px] bg-background border-border"
                  />
                ) : (
                  <p className="text-sm text-foreground leading-relaxed">
                    {editedTask.description}
                  </p>
                )}
              </div>

              {/* Assignee */}
              <div>
                <h3 className="text-sm font-medium text-muted-foreground mb-3">
                  Assignee
                </h3>
                <div className="flex items-center space-x-3">
                  <Avatar className="h-7 w-7">
                    <AvatarImage src={editedTask.assignee?.avatar} />
                    <AvatarFallback className="bg-muted text-muted-foreground">
                      {editedTask.assignee?.name.charAt(0)}
                    </AvatarFallback>
                  </Avatar>
                  <span className="text-sm text-foreground">
                    {editedTask.assignee?.name}
                  </span>
                </div>
              </div>

              {/* Status */}
              <div>
                <h3 className="text-sm font-medium text-muted-foreground mb-2">
                  Status
                </h3>
                {editMode ? (
                  <Select
                    value={editedTask.status}
                    onValueChange={handleStatusChange}
                  >
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder="Select status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="todo">To Do</SelectItem>
                      <SelectItem value="in-progress">In Progress</SelectItem>
                      <SelectItem value="done">Done</SelectItem>
                      <SelectItem value="blocked">Blocked</SelectItem>
                    </SelectContent>
                  </Select>
                ) : (
                  <Badge
                    variant="outline"
                    className={getStatusColor(editedTask.status)}
                  >
                    {formatStatusLabel(editedTask.status)}
                  </Badge>
                )}
              </div>

              {/* Priority */}
              <div>
                <h3 className="text-sm font-medium text-muted-foreground mb-2">
                  Priority
                </h3>
                {editMode ? (
                  <Select
                    value={editedTask.priority}
                    onValueChange={handlePriorityChange}
                  >
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder="Select priority" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="low">Low</SelectItem>
                      <SelectItem value="medium">Medium</SelectItem>
                      <SelectItem value="high">High</SelectItem>
                    </SelectContent>
                  </Select>
                ) : (
                  <div className="flex items-center space-x-2">
                    <div
                      className={`w-3 h-3 rounded-full ${getPriorityColor(editedTask.priority)}`}
                    />
                    <span className="text-sm capitalize">
                      {editedTask.priority}
                    </span>
                  </div>
                )}
              </div>

              {/* Due Date */}
              {editedTask.dueDate && (
                <div>
                  <h3 className="text-sm font-medium text-muted-foreground mb-2">
                    Due Date
                  </h3>
                  <div className="flex items-center space-x-2">
                    <Calendar className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm">
                      {format(editedTask.dueDate, "MMM dd, yyyy")}
                    </span>
                  </div>
                </div>
              )}

              {/* Labels */}
              {editedTask.labels && editedTask.labels.length > 0 && (
                <div>
                  <h3 className="text-sm font-medium text-muted-foreground mb-2">
                    Labels
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {editedTask.labels.map((label, index) => (
                      <Badge key={index} variant="secondary">
                        {label}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}

              <Separator className="my-6" />

              {/* Comments section */}
              <div>
                <h3 className="text-sm font-medium mb-4 text-foreground">
                  Comments
                </h3>
                <div className="space-y-4">
                  {editedTask.comments &&
                    editedTask.comments.map((comment) => (
                      <div key={comment.id} className="flex space-x-3">
                        <Avatar className="h-8 w-8">
                          <AvatarImage src={comment.author.avatar} />
                          <AvatarFallback className="bg-muted text-muted-foreground">
                            {comment.author.name.charAt(0)}
                          </AvatarFallback>
                        </Avatar>
                        <div className="flex-1">
                          <div className="flex items-center justify-between">
                            <p className="text-sm font-medium text-foreground">
                              {comment.author.name}
                            </p>
                            <span className="text-xs text-muted-foreground">
                              {format(comment.timestamp, "MMM dd, h:mm a")}
                            </span>
                          </div>
                          <p className="text-sm mt-2 text-foreground leading-relaxed">
                            {comment.content}
                          </p>
                        </div>
                      </div>
                    ))}
                </div>

                {/* New comment input */}
                <div className="mt-6 space-y-3">
                  <Textarea
                    placeholder="Add a comment..."
                    value={newComment}
                    onChange={(e) => setNewComment(e.target.value)}
                    className="min-h-[80px] bg-background border-border"
                  />
                  <div className="flex justify-end">
                    <Button
                      onClick={handleCommentSubmit}
                      disabled={!newComment.trim()}
                      className="bg-primary hover:bg-primary/90"
                    >
                      Comment
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
};

export default TaskDetailView;
