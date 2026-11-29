import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { AppointmentRequests } from "./AppointmentRequests";
import { ScheduledAppointments } from "./ScheduledAppointments";
import { WeeklyScheduleEditor } from "./WeeklyScheduleEditor";
import { 
  Calendar, 
  Clock, 
  Users, 
  Settings,
  CheckCircle,
  AlertCircle
} from "lucide-react";

interface AppointmentStats {
  pendingRequests: number;
  todayAppointments: number;
  weeklyAppointments: number;
  availableSlots: number;
}

interface AppointmentManagementProps {
  onViewPatientDetails?: (patientName: string) => void;
}

export function AppointmentManagement({ onViewPatientDetails }: AppointmentManagementProps) {
  const [activeTab, setActiveTab] = useState("requests");

  // Mock stats data
  const stats: AppointmentStats = {
    pendingRequests: 12,
    todayAppointments: 8,
    weeklyAppointments: 45,
    availableSlots: 32
  };

  const statCards = [
    {
      title: "Pending Requests",
      value: stats.pendingRequests.toString(),
      icon: AlertCircle,
      color: "#4B7486",
      description: "Awaiting approval"
    },
    {
      title: "Today's Appointments",
      value: stats.todayAppointments.toString(),
      icon: Calendar,
      color: "#A4C086",
      description: "Scheduled for today"
    },
    {
      title: "This Week",
      value: stats.weeklyAppointments.toString(),
      icon: Users,
      color: "#092D13",
      description: "Total appointments"
    },
    {
      title: "Available Slots",
      value: stats.availableSlots.toString(),
      icon: Clock,
      color: "#4B7486",
      description: "Open time slots"
    }
  ];

  return (
    <div className="space-y-6">
      {/* Overview Stats */}

      {/* Main Tabs */}
      <Card className="border-0 shadow-sm">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <CardHeader className="pb-4">
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center space-x-2">
                <Calendar className="h-6 w-6" style={{ color: '#4B7486' }} />
                <span>Appointment Management</span>
              </CardTitle>
              <TabsList className="grid w-auto grid-cols-3">
                <TabsTrigger value="requests" className="flex items-center space-x-2">
                  <AlertCircle className="h-4 w-4" />
                  <span>Requests</span>
                  {stats.pendingRequests > 0 && (
                    <Badge variant="destructive" className="ml-1 h-5 w-5 rounded-full p-0 text-xs">
                      {stats.pendingRequests}
                    </Badge>
                  )}
                </TabsTrigger>
                <TabsTrigger value="scheduled" className="flex items-center space-x-2">
                  <CheckCircle className="h-4 w-4" />
                  <span>Scheduled</span>
                </TabsTrigger>
                <TabsTrigger value="schedule" className="flex items-center space-x-2">
                  <Settings className="h-4 w-4" />
                  <span>My Schedule</span>
                </TabsTrigger>
              </TabsList>
            </div>
          </CardHeader>

          <CardContent className="p-0">
            <TabsContent value="requests" className="mt-0">
              <AppointmentRequests />
            </TabsContent>

            <TabsContent value="scheduled" className="mt-0">
              <ScheduledAppointments onViewPatientDetails={onViewPatientDetails} />
            </TabsContent>

            <TabsContent value="schedule" className="mt-0">
              <WeeklyScheduleEditor />
            </TabsContent>
          </CardContent>
        </Tabs>
      </Card>
    </div>
  );
}