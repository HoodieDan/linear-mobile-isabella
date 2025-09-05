import React from "react";
import { motion } from "framer-motion";
import { Card, CardContent } from "./ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Badge } from "./ui/badge";
import { AlertCircle, Clock } from "lucide-react";

export interface TaskCardProps {
  id: string;
  title: string;
  description?: string;
  assignee?: {
    name: string;
    avatar?: string;
  };
  priority: "low" | "medium" | "high";
  dueDate?: Date;
  labels?: Array<{
    text: string;
    color?: string;
  }>;
  isBlocked?: boolean;
  onClick?: () => void;
}

const priorityColors = {
  low: "bg-green-500",
  medium: "bg-yellow-500",
  high: "bg-red-500",
};

const TaskCard: React.FC<TaskCardProps> = ({
  title = "Untitled Task",
  description = "",
  assignee = { name: "Unassigned" },
  priority = "medium",
  dueDate,
  labels = [],
  isBlocked = false,
  onClick,
}) => {
  // Format due date if it exists
  const formattedDueDate = dueDate
    ? new Date(dueDate).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
      })
    : null;

  return (
    <motion.div whileTap={{ scale: 0.98 }} className="w-full" onClick={onClick}>
      <Card className="bg-card border-border hover:border-border/80 shadow-sm cursor-pointer transition-all duration-200 overflow-hidden hover:shadow-md">
        <CardContent className="p-4">
          <div className="flex flex-col gap-3">
            {/* Priority indicator and title */}
            <div className="flex items-start gap-3">
              <div
                className={`w-2 h-2 rounded-full mt-1.5 ${priorityColors[priority]}`}
              />
              <h3 className="text-sm font-medium text-card-foreground flex-1 line-clamp-2 leading-relaxed">
                {title}
              </h3>
            </div>

            {/* Description preview if available */}
            {description && (
              <p className="text-xs text-muted-foreground line-clamp-2 leading-relaxed ml-5">
                {description}
              </p>
            )}

            {/* Labels */}
            {labels.length > 0 && (
              <div className="flex flex-wrap gap-1.5 ml-5">
                {labels.slice(0, 3).map((label, index) => (
                  <Badge
                    key={index}
                    variant="secondary"
                    className="text-xs py-0.5 h-5 bg-muted text-muted-foreground border-0"
                  >
                    {label.text}
                  </Badge>
                ))}
                {labels.length > 3 && (
                  <Badge
                    variant="secondary"
                    className="text-xs py-0.5 h-5 bg-muted text-muted-foreground border-0"
                  >
                    +{labels.length - 3}
                  </Badge>
                )}
              </div>
            )}

            {/* Footer with assignee, due date, and blocked status */}
            <div className="flex items-center justify-between mt-2 ml-5">
              <div className="flex items-center gap-2">
                <Avatar className="h-5 w-5">
                  {assignee.avatar && (
                    <AvatarImage src={assignee.avatar} alt={assignee.name} />
                  )}
                  <AvatarFallback className="text-[10px] bg-muted text-muted-foreground">
                    {assignee.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </AvatarFallback>
                </Avatar>
                <span className="text-xs text-muted-foreground">
                  {assignee.name}
                </span>
              </div>

              <div className="flex items-center gap-2">
                {isBlocked && (
                  <div className="flex items-center">
                    <AlertCircle className="h-3.5 w-3.5 text-destructive" />
                  </div>
                )}
                {formattedDueDate && (
                  <div className="flex items-center gap-1 text-xs text-muted-foreground">
                    <Clock className="h-3 w-3" />
                    <span>{formattedDueDate}</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
};

export default TaskCard;
