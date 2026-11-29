import { 
  Home, 
  Calendar, 
  Users, 
  Settings, 
  Activity,
  Pill,
  MessageSquare,
  Stethoscope
} from "lucide-react";
import { Button } from "../ui/button";
import { Separator } from "../ui/separator";

interface SidebarNavProps {
  currentPage?: string;
  onNavigate?: (page: string) => void;
}

export function SidebarNav({ currentPage = "dashboard", onNavigate }: SidebarNavProps) {
  const navigation = [
    { name: "Dashboard", icon: Home, page: "dashboard" },
    { name: "Appointments", icon: Calendar, page: "appointments" },
    { name: "Patients", icon: Users, page: "patients" },
    { name: "Write Diagnosis", icon: Stethoscope, page: "diagnosis" },
    { name: "Prescribe Medication", icon: Pill, page: "prescriptions" },
    { name: "Messages", icon: MessageSquare, page: "messages" },
  ];

  const bottomNavigation = [
    { name: "Settings", icon: Settings, page: "settings" },
  ];
  return (
    <div className="flex h-full w-64 flex-col bg-white border-r border-gray-200">
      {/* Logo */}
      <div className="flex h-16 items-center px-6" style={{ backgroundColor: '#092D13' }}>
        <div className="flex items-center space-x-3">
          <Activity className="h-8 w-8" style={{ color: '#A4C086' }} />
          <span className="text-xl font-semibold text-white">MediSync</span>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-1 px-3 py-4">
        {navigation.map((item) => {
          const Icon = item.icon;
          const isCurrent = currentPage === item.page;
          return (
            <Button
              key={item.name}
              variant={isCurrent ? "default" : "ghost"}
              className={`w-full justify-start ${
                isCurrent 
                  ? 'text-white' 
                  : 'text-gray-600 hover:text-gray-900'
              }`}
              style={isCurrent ? { backgroundColor: '#4B7486' } : {}}
              onClick={() => onNavigate?.(item.page)}
            >
              <Icon className="mr-3 h-5 w-5" />
              {item.name}
            </Button>
          );
        })}
      </nav>

      <Separator className="mx-3" />

      {/* Bottom Navigation */}
      <nav className="space-y-1 px-3 py-4">
        {bottomNavigation.map((item) => {
          const Icon = item.icon;
          const isCurrent = currentPage === item.page;
          return (
            <Button
              key={item.name}
              variant={isCurrent ? "default" : "ghost"}
              className={`w-full justify-start ${
                isCurrent 
                  ? 'text-white' 
                  : 'text-gray-600 hover:text-gray-900'
              }`}
              style={isCurrent ? { backgroundColor: '#4B7486' } : {}}
              onClick={() => onNavigate?.(item.page)}
            >
              <Icon className="mr-3 h-5 w-5" />
              {item.name}
            </Button>
          );
        })}
      </nav>
    </div>
  );
}