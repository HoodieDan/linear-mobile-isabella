import React, { useState } from "react";
import { Home, Inbox, Search, User, Plus } from "lucide-react";
import { motion } from "framer-motion";

interface NavigationItem {
  name: string;
  icon: React.ReactNode;
  href: string;
}

interface BottomNavigationProps {
  activeTab?: string;
  onTabChange?: (tab: string) => void;
}

const BottomNavigation = ({
  activeTab = "home",
  onTabChange = () => {},
}: BottomNavigationProps) => {
  const [active, setActive] = useState(activeTab);

  const navigationItems: NavigationItem[] = [
    {
      name: "home",
      icon: <Home size={18} />,
      href: "/home",
    },
    {
      name: "inbox",
      icon: <Inbox size={18} />,
      href: "/inbox",
    },
    {
      name: "search",
      icon: <Search size={18} />,
      href: "/search",
    },
    {
      name: "my issues",
      icon: <User size={18} />,
      href: "/my-issues",
    },
    {
      name: "create",
      icon: <Plus size={18} />,
      href: "/create",
    },
  ];

  const handleTabChange = (tabName: string) => {
    setActive(tabName);
    onTabChange(tabName);
  };

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-background/80 backdrop-blur-sm border-t border-border/50 h-16 px-2 z-50">
      <div className="max-w-md mx-auto h-full flex items-center justify-around">
        {navigationItems.map((item) => (
          <NavItem
            key={item.name}
            item={item}
            isActive={active === item.name}
            onClick={() => handleTabChange(item.name)}
          />
        ))}
      </div>
    </div>
  );
};

interface NavItemProps {
  item: NavigationItem;
  isActive: boolean;
  onClick: () => void;
}

const NavItem = ({ item, isActive, onClick }: NavItemProps) => {
  return (
    <motion.button
      className={`relative flex flex-col items-center justify-center w-16 h-full transition-colors ${isActive ? "text-primary" : "text-muted-foreground hover:text-foreground"}`}
      onClick={onClick}
      whileTap={{ scale: 0.95 }}
    >
      {isActive && (
        <motion.div
          className="absolute top-0 h-0.5 w-6 bg-primary rounded-b-sm"
          layoutId="activeTab"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.2 }}
        />
      )}
      <div className="flex flex-col items-center justify-center space-y-1">
        {item.icon}
        <span className="text-xs font-medium capitalize">{item.name}</span>
      </div>
    </motion.button>
  );
};

export default BottomNavigation;
