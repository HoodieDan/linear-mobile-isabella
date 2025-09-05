import React from "react";
import { ArrowLeft, Filter } from "lucide-react";
import { motion } from "framer-motion";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import BottomNavigation from "./BottomNavigation";

interface InboxItem {
  id: string;
  project: string;
  title: string;
  description: string;
  author: string;
  avatar: string;
  timestamp: string;
  type: "update" | "member" | "notification";
  isUnread?: boolean;
}

interface InboxScreenProps {
  onBack?: () => void;
  activeTab?: string;
  onTabChange?: (tab: string) => void;
}

const InboxScreen = ({
  onBack = () => {},
  activeTab = "inbox",
  onTabChange = () => {},
}: InboxScreenProps) => {
  const inboxItems: InboxItem[] = [
    {
      id: "1",
      project: "iOS Mobile App",
      title: "New project update",
      description: "by samlee.slmobbin",
      author: "Sam Lee",
      avatar:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&q=80",
      timestamp: "3mo",
      type: "update",
      isUnread: true,
    },
    {
      id: "2",
      project: "iOS Mobile App",
      title: "Added as a project member",
      description: "by samlee.slmobbin",
      author: "Sam Lee",
      avatar:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&q=80",
      timestamp: "3mo",
      type: "member",
    },
    {
      id: "3",
      project: "Payment gateway integration 2.0",
      title: "New project update",
      description: "by alexchen.designpro",
      author: "Alex Chen",
      avatar:
        "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&q=80",
      timestamp: "3mo",
      type: "update",
      isUnread: true,
    },
    {
      id: "4",
      project: "Payment gateway integration 2.0",
      title: "Added as a project member",
      description: "by sarahkim.frontend",
      author: "Sarah Kim",
      avatar:
        "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&q=80",
      timestamp: "3mo",
      type: "member",
    },
  ];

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

      {/* Inbox Items */}
      <main className="flex-1 overflow-y-auto pb-16">
        <div className="px-6 py-4 space-y-4">
          <div className="mb-6">
            <p className="text-sm text-muted-foreground">SL Mobbin</p>
            <h2 className="text-2xl font-semibold text-foreground">Inbox</h2>
          </div>
          {inboxItems.map((item) => (
            <InboxItemCard key={item.id} item={item} />
          ))}
        </div>
      </main>

      <BottomNavigation activeTab={activeTab} onTabChange={onTabChange} />
    </div>
  );
};

interface InboxItemCardProps {
  item: InboxItem;
}

const InboxItemCard = ({ item }: InboxItemCardProps) => {
  return (
    <motion.div
      className="flex items-start space-x-3 p-3 rounded-lg hover:bg-accent/50 transition-colors cursor-pointer"
      whileTap={{ scale: 0.98 }}
    >
      <div className="relative">
        <Avatar className="w-10 h-10">
          <AvatarImage src={item.avatar} alt={item.author} />
          <AvatarFallback className="bg-muted text-muted-foreground text-sm">
            {item.author
              .split(" ")
              .map((n) => n[0])
              .join("")}
          </AvatarFallback>
        </Avatar>
        {item.type === "update" && (
          <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 rounded-full flex items-center justify-center">
            <div className="w-2 h-2 bg-background rounded-full" />
          </div>
        )}
      </div>

      <div className="flex-1 min-w-0">
        <div className="flex items-center space-x-2 mb-1">
          {item.isUnread && <div className="w-2 h-2 bg-primary rounded-full" />}
          <h3 className="font-medium text-foreground text-sm truncate">
            {item.project}
          </h3>
        </div>

        <p className="text-muted-foreground text-sm mb-1">
          {item.title} {item.description}
        </p>

        <p className="text-muted-foreground/60 text-xs">{item.timestamp}</p>
      </div>
    </motion.div>
  );
};

export default InboxScreen;
