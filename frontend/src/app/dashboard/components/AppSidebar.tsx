import { Heart, X } from "lucide-react";
import { Button } from "./ui/button";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  useSidebar
} from "./ui/sidebar";
import { navigationItems, logoutItem, NavigationPage } from "./NavigationConfig";

interface AppSidebarProps {
  currentPage: NavigationPage;
  onPageChange: (page: NavigationPage) => void;
  onLogout: () => void;
}

export default function AppSidebar({ currentPage, onPageChange, onLogout }: AppSidebarProps) {
  const { setOpenMobile, isMobile } = useSidebar();

  const handleNavigation = (pageId: NavigationPage) => {
    onPageChange(pageId);
    if (isMobile) setOpenMobile(false);
  };

  return (
    <Sidebar>
      <SidebarHeader className="p-4 sm:p-6 pb-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-primary/10 rounded-lg shrink-0">
              <Heart className="h-6 w-6 sm:h-8 sm:w-8 text-primary" />
            </div>
            <div className="min-w-0">
              <h2 className="text-lg sm:text-xl">MediSync</h2>
              <p className="text-xs sm:text-sm text-sidebar-foreground/70 truncate">Patient Portal</p>
            </div>
          </div>
          {isMobile && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setOpenMobile(false)}
              className="h-8 w-8 p-0 text-sidebar-foreground/70 hover:text-sidebar-foreground hover:bg-sidebar-accent/10"
            >
              <X className="h-4 w-4" />
            </Button>
          )}
        </div>
      </SidebarHeader>

      <SidebarContent className="px-2 sm:px-3">
        <SidebarMenu className="space-y-1 sm:space-y-2">
          {navigationItems.map((item) => {
            const Icon = item.icon;
            return (
              <SidebarMenuItem key={item.id}>
                <SidebarMenuButton
                  onClick={() => handleNavigation(item.id)}
                  isActive={currentPage === item.id}
                  size="lg"
                  className="h-11 sm:h-12 px-3 sm:px-4 gap-3 text-sm sm:text-base"
                >
                  <Icon className="h-4 w-4 sm:h-5 sm:w-5 shrink-0" />
                  <span>{item.label}</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            );
          })}
        </SidebarMenu>
      </SidebarContent>

      <SidebarFooter className="p-3 sm:p-4 mt-auto">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              onClick={onLogout}
              size="lg"
              className="h-11 sm:h-12 px-3 sm:px-4 gap-3 text-sidebar-foreground/70 hover:text-sidebar-foreground hover:bg-sidebar-accent/10 text-sm sm:text-base"
            >
              <logoutItem.icon className="h-4 w-4 sm:h-5 sm:w-5 shrink-0" />
              <span>{logoutItem.label}</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}