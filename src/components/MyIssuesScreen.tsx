import React, { useState } from "react";
import {
  Plus,
  Filter,
  BarChart3,
  Circle,
  CheckCircle2,
  Clock,
  AlertCircle,
} from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import BottomNavigation from "./BottomNavigation";

interface Issue {
  id: string;
  title: string;
  status: "todo" | "in-progress" | "done" | "blocked";
  priority: "low" | "medium" | "high";
  project?: string;
  labels?: string[];
  assignee?: string;
}

interface MyIssuesScreenProps {
  activeTab?: string;
  onTabChange?: (tab: string) => void;
  defaultTab?: "assigned" | "created" | "subscribed";
}

const MyIssuesScreen = ({
  activeTab = "my issues",
  onTabChange = () => {},
  defaultTab = "assigned",
}: MyIssuesScreenProps) => {
  const [selectedFilter, setSelectedFilter] = useState(defaultTab);

  // Mock data for issues - different sets based on tab
  const getIssuesForTab = (tab: string): Issue[] => {
    if (tab === "created") {
      return [
        {
          id: "c1",
          title: "Design System Component Library",
          status: "in-progress",
          priority: "high",
          project: "Design System",
          labels: ["Design", "Components"],
        },
        {
          id: "c2",
          title: "User Authentication Flow",
          status: "todo",
          priority: "medium",
          project: "Mobile App",
          labels: ["Auth", "Security"],
        },
        {
          id: "c3",
          title: "API Documentation Update",
          status: "blocked",
          priority: "low",
          project: "Backend",
          labels: ["Documentation"],
        },
        {
          id: "c4",
          title: "Performance Optimization",
          status: "done",
          priority: "high",
          project: "Web Platform",
          labels: ["Performance", "Optimization"],
        },
      ];
    }

    if (tab === "subscribed") {
      return [
        {
          id: "s1",
          title: "Database Migration Planning",
          status: "in-progress",
          priority: "high",
          project: "Infrastructure",
          labels: ["Database", "Migration"],
        },
        {
          id: "s2",
          title: "Security Audit Report",
          status: "todo",
          priority: "high",
          project: "Security Team",
          labels: ["Security", "Audit"],
        },
        {
          id: "s3",
          title: "Team Onboarding Process",
          status: "blocked",
          priority: "medium",
          project: "HR Operations",
          labels: ["Process", "Onboarding"],
        },
        {
          id: "s4",
          title: "Quarterly Business Review",
          status: "done",
          priority: "low",
          project: "Executive Team",
          labels: ["Review", "Business"],
        },
      ];
    }

    // Default issues for assigned tab
    return [
      {
        id: "1",
        title: "Product Review and Rating",
        status: "in-progress",
        priority: "medium",
        project: "iOS Mobile App",
        labels: ["Feature", "UI"],
      },
      {
        id: "2",
        title: "Implement Product Wishlist Feature",
        status: "todo",
        priority: "low",
        project: "iOS Mobile App",
        labels: ["Feature"],
      },
      {
        id: "3",
        title: "Research: Abandoned Cart Recovery",
        status: "blocked",
        priority: "high",
        project: "E-commerce Platform",
        labels: ["Research", "Analytics"],
      },
      {
        id: "4",
        title: "Code Review: Product Search & Filter",
        status: "done",
        priority: "medium",
        project: "iOS Mobile App",
        labels: ["Code Review"],
      },
    ];
  };

  const issues = getIssuesForTab(selectedFilter);

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "todo":
        return <Circle className="w-4 h-4 text-muted-foreground" />;
      case "in-progress":
        return <Clock className="w-4 h-4 text-yellow-500" />;
      case "done":
        return <CheckCircle2 className="w-4 h-4 text-green-500" />;
      case "blocked":
        return <AlertCircle className="w-4 h-4 text-red-500" />;
      default:
        return <Circle className="w-4 h-4 text-muted-foreground" />;
    }
  };

  const getPriorityIcon = (priority: string) => {
    return <BarChart3 className="w-4 h-4 text-muted-foreground" />;
  };

  const groupedIssues = {
    "In Progress": issues.filter((issue) => issue.status === "in-progress"),
    Todo: issues.filter((issue) => issue.status === "todo"),
    Backlog: issues.filter((issue) => issue.status === "blocked"),
    Done: issues.filter((issue) => issue.status === "done"),
  };

  return (
    <div className="w-[390px] h-[844px] flex flex-col bg-background text-foreground overflow-hidden mx-auto">
      {/* Header */}
      <header className="flex items-center justify-between px-6 py-4 border-b border-border/50 bg-background/80 backdrop-blur-sm">
        <div className="flex items-center space-x-3">
          <img src="/Vector.png" alt="Tempo Logo" className="w-6 h-6" />
          <h1 className="text-lg font-medium text-foreground">Tempo</h1>
        </div>
        <div className="flex items-center space-x-3">
          <motion.button
            className="p-2 hover:bg-accent rounded-md transition-colors"
            whileTap={{ scale: 0.95 }}
          >
            <Filter size={18} className="text-muted-foreground" />
          </motion.button>
          <motion.div
            className="w-7 h-7 rounded-full bg-linear-700 border border-border flex items-center justify-center text-foreground hover:bg-linear-600 transition-colors"
            whileTap={{ scale: 0.95 }}
          >
            <span className="text-xs font-medium">AJ</span>
          </motion.div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto pb-16">
        <div className="px-6 py-4">
          {/* Title Section */}
          <div className="mb-6">
            <p className="text-sm text-muted-foreground">slmobbin</p>
            <h2 className="text-2xl font-semibold text-foreground mb-4">
              My Issues
            </h2>

            {/* Filter Tabs */}
            <Tabs value={selectedFilter} onValueChange={setSelectedFilter}>
              <TabsList className="grid w-full grid-cols-3 bg-muted/30">
                <TabsTrigger value="assigned" className="text-sm">
                  Assigned
                </TabsTrigger>
                <TabsTrigger value="created" className="text-sm">
                  Created
                </TabsTrigger>
                <TabsTrigger value="subscribed" className="text-sm">
                  Subscribed
                </TabsTrigger>
              </TabsList>
            </Tabs>
          </div>

          {/* Issues Sections */}
          <div className="space-y-6">
            {Object.entries(groupedIssues).map(
              ([sectionTitle, sectionIssues]) => (
                <div key={sectionTitle}>
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-lg font-medium text-muted-foreground">
                      {sectionTitle}
                    </h3>
                    <Button variant="ghost" size="icon" className="h-6 w-6">
                      <Plus className="h-4 w-4 text-muted-foreground" />
                    </Button>
                  </div>

                  <div className="space-y-2">
                    {sectionIssues.map((issue) => (
                      <IssueCard key={issue.id} issue={issue} />
                    ))}
                  </div>
                </div>
              ),
            )}
          </div>
        </div>
      </main>

      <BottomNavigation activeTab={activeTab} onTabChange={onTabChange} />
    </div>
  );
};

interface IssueCardProps {
  issue: Issue;
}

const IssueCard = ({ issue }: IssueCardProps) => {
  const getStatusIcon = (status: string) => {
    switch (status) {
      case "todo":
        return <Circle className="w-4 h-4 text-muted-foreground" />;
      case "in-progress":
        return <Clock className="w-4 h-4 text-yellow-500" />;
      case "done":
        return <CheckCircle2 className="w-4 h-4 text-green-500" />;
      case "blocked":
        return <AlertCircle className="w-4 h-4 text-red-500" />;
      default:
        return <Circle className="w-4 h-4 text-muted-foreground" />;
    }
  };

  const getPriorityIcon = (priority: string) => {
    return <BarChart3 className="w-4 h-4 text-muted-foreground" />;
  };

  return (
    <motion.div
      className="flex items-center space-x-3 p-3 rounded-lg hover:bg-accent/30 transition-colors cursor-pointer"
      whileTap={{ scale: 0.98 }}
    >
      <div className="flex items-center space-x-2">
        {getPriorityIcon(issue.priority)}
        {getStatusIcon(issue.status)}
      </div>

      <div className="flex-1 min-w-0">
        <h4 className="font-medium text-foreground text-sm truncate">
          {issue.title}
        </h4>
      </div>
    </motion.div>
  );
};

export default MyIssuesScreen;
