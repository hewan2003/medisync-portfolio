import { SidebarTrigger } from "./ui/sidebar";
import { NotificationCenter } from "./NotificationCenter";

export default function AppHeader() {
  return (
    <div className="border-b p-3 sm:p-4 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-30">
      <div className="flex items-center justify-between">
        <SidebarTrigger className="h-8 w-8 sm:h-9 sm:w-9" />
        <NotificationCenter />
      </div>
    </div>
  );
}