import React from 'react';
import { NavLink } from 'react-router-dom';
import { Home, Compass, PlusSquare, Bell, User } from 'lucide-react';
import { cn } from '@/lib/utils';
const MOBILE_NAV = [
  { icon: Home, path: "/home", label: "Home" },
  { icon: Compass, path: "/explore", label: "Explore" },
  { icon: PlusSquare, path: "/create", label: "Create" },
  { icon: Bell, path: "/notifications", label: "Activity" },
  { icon: User, path: "/profile/me", label: "Profile" },
];
export function BottomNavbar() {
  return (
    <div className="fixed bottom-0 left-0 right-0 h-16 bg-background/80 backdrop-blur-md border-t border-border/50 z-50 flex items-center justify-around px-2">
      {MOBILE_NAV.map((item) => (
        <NavLink
          key={item.path}
          to={item.path}
          className={({ isActive }) => cn(
            "flex flex-col items-center justify-center w-12 h-12 rounded-2xl transition-all duration-200",
            isActive ? "text-brand-primary bg-brand-primary/10" : "text-muted-foreground hover:bg-accent/50"
          )}
        >
          <item.icon className="size-6" />
        </NavLink>
      ))}
    </div>
  );
}