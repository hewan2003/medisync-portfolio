import { Activity, FileText, Calendar, LogOut } from "lucide-react";

export const navigationItems = [
  {
    id: "dashboard",
    label: "Dashboard",
    icon: Activity,
  },
  {
    id: "consultations", 
    label: "Consultations",
    icon: Calendar,
  },
  {
    id: "ehr",
    label: "Medical Records", 
    icon: FileText,
  },
] as const;

export const logoutItem = {
  id: "logout",
  label: "Logout", 
  icon: LogOut,
} as const;

export type NavigationPage = typeof navigationItems[number]["id"];