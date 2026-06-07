import React from "react";
import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/app-sidebar";
import { TopNavbar } from "@/components/TopNavbar";
import { BottomNavbar } from "@/components/BottomNavbar";
import { useIsMobile } from "@/hooks/use-mobile";
type AppLayoutProps = {
  children: React.ReactNode;
  container?: boolean;
};
export function AppLayout({ children, container = false }: AppLayoutProps): JSX.Element {
  const isMobile = useIsMobile();
  return (
    <SidebarProvider defaultOpen={!isMobile}>
      {!isMobile && <AppSidebar />}
      <SidebarInset className="bg-background">
        <TopNavbar />
        <main className={`flex-1 ${isMobile ? "pb-20" : ""} pt-16`}>
          {container ? (
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-10 lg:py-12">
              {children}
            </div>
          ) : (
            children
          )}
        </main>
        {isMobile && <BottomNavbar />}
      </SidebarInset>
    </SidebarProvider>
  );
}