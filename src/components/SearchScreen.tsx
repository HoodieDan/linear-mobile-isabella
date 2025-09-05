import React, { useState } from "react";
import { Search, Filter, X } from "lucide-react";
import { motion } from "framer-motion";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import BottomNavigation from "./BottomNavigation";

interface SearchResult {
  id: string;
  type: "task" | "project" | "user";
  title: string;
  description?: string;
  project?: string;
  assignee?: {
    name: string;
    avatar: string;
  };
  priority?: "low" | "medium" | "high";
  status?: "todo" | "in-progress" | "done" | "blocked";
  labels?: string[];
}

interface SearchScreenProps {
  activeTab?: string;
  onTabChange?: (tab: string) => void;
}

const SearchScreen = ({
  activeTab = "search",
  onTabChange = () => {},
}: SearchScreenProps) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [isSearching, setIsSearching] = useState(false);
  const [searchResults, setSearchResults] = useState<SearchResult[]>([]);

  // Mock search results
  const mockResults: SearchResult[] = [
    {
      id: "1",
      type: "task",
      title: "Design Kanban UI",
      description: "Create a clean, minimalist UI for the Kanban board",
      project: "Mobile App Project",
      assignee: {
        name: "Alex Johnson",
        avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Alex",
      },
      priority: "high",
      status: "in-progress",
      labels: ["Design", "UI/UX"],
    },
    {
      id: "2",
      type: "task",
      title: "Implement authentication flow",
      description: "Add user login and authentication flow",
      project: "Mobile App Project",
      assignee: {
        name: "Morgan Chen",
        avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Morgan",
      },
      priority: "high",
      status: "done",
      labels: ["Security", "Backend"],
    },
    {
      id: "3",
      type: "project",
      title: "iOS Mobile App",
      description: "Main mobile application project",
    },
    {
      id: "4",
      type: "user",
      title: "Sam Taylor",
      description: "Frontend Developer",
      assignee: {
        name: "Sam Taylor",
        avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sam",
      },
    },
  ];

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    if (query.trim()) {
      setIsSearching(true);
      // Simulate search delay
      setTimeout(() => {
        const filtered = mockResults.filter(
          (item) =>
            item.title.toLowerCase().includes(query.toLowerCase()) ||
            item.description?.toLowerCase().includes(query.toLowerCase()) ||
            item.project?.toLowerCase().includes(query.toLowerCase()),
        );
        setSearchResults(filtered);
        setIsSearching(false);
      }, 300);
    } else {
      setSearchResults([]);
      setIsSearching(false);
    }
  };

  const clearSearch = () => {
    setSearchQuery("");
    setSearchResults([]);
    setIsSearching(false);
  };

  const getPriorityColor = (priority?: string) => {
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

  const getStatusColor = (status?: string) => {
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

  const formatStatusLabel = (status?: string) => {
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

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "task":
        return "📋";
      case "project":
        return "📁";
      case "user":
        return "👤";
      default:
        return "📄";
    }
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

      {/* Search Section */}
      <main className="flex-1 overflow-y-auto pb-16">
        <div className="px-6 py-4">
          <div className="mb-6">
            <h2 className="text-2xl font-semibold text-foreground mb-4">
              Search
            </h2>

            {/* Search Input */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
              <Input
                type="text"
                placeholder="Search tasks, projects, or people..."
                value={searchQuery}
                onChange={(e) => handleSearch(e.target.value)}
                className="pl-10 pr-10 bg-background border-border focus:border-primary"
              />
              {searchQuery && (
                <Button
                  variant="ghost"
                  size="icon"
                  className="absolute right-1 top-1/2 transform -translate-y-1/2 h-8 w-8"
                  onClick={clearSearch}
                >
                  <X className="h-4 w-4" />
                </Button>
              )}
            </div>
          </div>

          {/* Search Results */}
          {isSearching && (
            <div className="flex items-center justify-center py-8">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
            </div>
          )}

          {!isSearching && searchQuery && searchResults.length === 0 && (
            <div className="flex flex-col items-center justify-center py-12">
              <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center mb-4">
                <Search className="h-6 w-6 text-muted-foreground" />
              </div>
              <p className="text-sm text-muted-foreground text-center">
                No results found for &quot;{searchQuery}&quot;
              </p>
              <p className="text-xs text-muted-foreground/60 text-center mt-1">
                Try searching for tasks, projects, or people
              </p>
            </div>
          )}

          {!isSearching && searchResults.length > 0 && (
            <div className="space-y-3">
              <p className="text-sm text-muted-foreground">
                {searchResults.length} result
                {searchResults.length !== 1 ? "s" : ""} found
              </p>
              {searchResults.map((result) => (
                <SearchResultCard key={result.id} result={result} />
              ))}
            </div>
          )}

          {!searchQuery && (
            <div className="space-y-6">
              {/* Recent Searches */}
              <div>
                <h3 className="text-sm font-medium text-muted-foreground mb-3">
                  Recent Searches
                </h3>
                <div className="space-y-2">
                  {["authentication", "kanban design", "mobile app"].map(
                    (term) => (
                      <motion.button
                        key={term}
                        className="flex items-center space-x-3 w-full p-3 rounded-lg hover:bg-accent/50 transition-colors text-left"
                        whileTap={{ scale: 0.98 }}
                        onClick={() => handleSearch(term)}
                      >
                        <Search className="h-4 w-4 text-muted-foreground" />
                        <span className="text-sm text-foreground">{term}</span>
                      </motion.button>
                    ),
                  )}
                </div>
              </div>

              {/* Quick Filters */}
              <div>
                <h3 className="text-sm font-medium text-muted-foreground mb-3">
                  Quick Filters
                </h3>
                <div className="flex flex-wrap gap-2">
                  {[
                    { label: "My Tasks", count: 5 },
                    { label: "High Priority", count: 3 },
                    { label: "In Progress", count: 8 },
                    { label: "Due Today", count: 2 },
                  ].map((filter) => (
                    <Badge
                      key={filter.label}
                      variant="secondary"
                      className="cursor-pointer hover:bg-accent transition-colors"
                    >
                      {filter.label} ({filter.count})
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </main>

      <BottomNavigation activeTab={activeTab} onTabChange={onTabChange} />
    </div>
  );
};

interface SearchResultCardProps {
  result: SearchResult;
}

const SearchResultCard = ({ result }: SearchResultCardProps) => {
  const getPriorityColor = (priority?: string) => {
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

  const getStatusColor = (status?: string) => {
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

  const formatStatusLabel = (status?: string) => {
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

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "task":
        return "📋";
      case "project":
        return "📁";
      case "user":
        return "👤";
      default:
        return "📄";
    }
  };

  return (
    <motion.div
      className="flex items-start space-x-3 p-4 rounded-lg border border-border hover:bg-accent/50 transition-colors cursor-pointer bg-card"
      whileTap={{ scale: 0.98 }}
    >
      <div className="flex-shrink-0">
        <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center">
          <span className="text-sm">{getTypeIcon(result.type)}</span>
        </div>
      </div>

      <div className="flex-1 min-w-0">
        <div className="flex items-center space-x-2 mb-1">
          <h3 className="font-medium text-foreground text-sm truncate">
            {result.title}
          </h3>
          {result.priority && (
            <div
              className={`w-2 h-2 rounded-full ${getPriorityColor(result.priority)}`}
            />
          )}
        </div>

        {result.description && (
          <p className="text-muted-foreground text-xs mb-2 line-clamp-2">
            {result.description}
          </p>
        )}

        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            {result.project && (
              <Badge variant="outline" className="text-xs">
                {result.project}
              </Badge>
            )}
            {result.status && (
              <Badge
                variant="secondary"
                className={`text-xs ${getStatusColor(result.status)}`}
              >
                {formatStatusLabel(result.status)}
              </Badge>
            )}
          </div>

          {result.assignee && (
            <div className="flex items-center space-x-1">
              <Avatar className="h-5 w-5">
                <AvatarImage
                  src={result.assignee.avatar}
                  alt={result.assignee.name}
                />
                <AvatarFallback className="text-[10px] bg-muted text-muted-foreground">
                  {result.assignee.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </AvatarFallback>
              </Avatar>
            </div>
          )}
        </div>

        {result.labels && result.labels.length > 0 && (
          <div className="flex flex-wrap gap-1 mt-2">
            {result.labels.slice(0, 3).map((label, index) => (
              <Badge
                key={index}
                variant="secondary"
                className="text-xs py-0.5 h-4 bg-muted text-muted-foreground border-0"
              >
                {label}
              </Badge>
            ))}
            {result.labels.length > 3 && (
              <Badge
                variant="secondary"
                className="text-xs py-0.5 h-4 bg-muted text-muted-foreground border-0"
              >
                +{result.labels.length - 3}
              </Badge>
            )}
          </div>
        )}
      </div>
    </motion.div>
  );
};

export default SearchScreen;
