import { API_BASE_URL } from "@/lib/api";
import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { 
  Phone, 
  Calendar,
  MessageSquare,
  AlertCircle,
  CalendarDays
} from "lucide-react";
import { AppointmentManagement } from "./AppointmentManagement";
import { CallHistory } from "./CallHistory";

interface CommunicationsAppointmentsProps {
  onViewPatientDetails?: (patientName: string) => void;
}

// API fetcher
async function fetchAppointments() {
  try {
    const res = await fetch(`${API_BASE_URL}/doctor/appointments`, {
      method: "GET",
      headers: { "Content-Type": "application/json" },
      credentials: "include", // keep if using cookie-based auth
    });

    if (!res.ok) throw new Error("Failed to fetch appointments");
    const data = await res.json();
    return data.appointments;
  } catch (err) {
    console.error(err);
    return [];
  }
}
export function CommunicationsAppointments({ onViewPatientDetails }: CommunicationsAppointmentsProps) {

  const [activeTab, setActiveTab] = useState("appointments");
  const [appointments, setAppointments] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
    useEffect(() => {
    fetchAppointments().then((apps) => {
      setAppointments(apps);
      setLoading(false);
    });
  }, []);
  // Mock data for stats calculation only
  const communicationEvents = [
    {
      id: "1",
      type: "appointment",
      patientName: "Emily Rodriguez",
      date: "2024-01-30",
      followUpRequired: true
    },
    {
      id: "2", 
      type: "call",
      patientName: "Emily Rodriguez",
      date: "2024-01-29",
      status: "completed",
      followUpRequired: false
    },
    {
      id: "3",
      type: "appointment", 
      patientName: "Michael Chen",
      date: "2024-01-29",
      status: "completed"
    },
    {
      id: "4",
      type: "call",
      patientName: "Michael Chen",
      date: "2024-01-29",
      status: "completed"
    },
    {
      id: "5",
      type: "call",
      patientName: "David Wilson",
      date: "2024-01-28",
      status: "missed",
      followUpRequired: true
    },
    {
      id: "6",
      type: "appointment",
      patientName: "Sarah Johnson",
      date: "2024-01-31",
      status: "confirmed"
    },
    {
      id: "7",
      type: "call",
      patientName: "Lisa Anderson", 
      date: "2024-01-27",
      status: "completed"
    },
    {
      id: "8",
      type: "appointment",
      patientName: "Robert Garcia",
      date: "2024-02-02",
      status: "confirmed",
      followUpRequired: true
    }
  ];

  const todaysEvents = appointments.filter(event => 
    event.date === new Date().toISOString().split('T')[0]
  );

  const missedCalls = appointments.filter(event => 
    event.type === "call" && event.status === "missed"
  );

  const upcomingAppointments = appointments.filter(event =>
    event.type === "appointment" && new Date(event.date) >= new Date()
  );

  const followUpRequired = appointments.filter(event => event.followUpRequired);

  return (
    <div className="space-y-6">
      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="bg-white/60 backdrop-blur-sm border border-[#092d13]/20 shadow-lg">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Today&apos;s Activity</p>
                <p className="text-2xl font-semibold text-gray-900 mt-1">
                  {todaysEvents.length}
                </p>
                <p className="text-xs text-gray-500 mt-1">
                  Calls & appointments
                </p>
              </div>
              <div 
                className="p-3 rounded-lg"
                style={{ backgroundColor: '#A4C086' + "20" }}
              >
                <CalendarDays className="h-6 w-6" style={{ color: '#A4C086' }} />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white/60 backdrop-blur-sm border border-[#092d13]/20 shadow-lg">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Missed Calls</p>
                <p className="text-2xl font-semibold text-gray-900 mt-1">
                  {missedCalls.length}
                </p>
                <p className="text-xs text-gray-500 mt-1">
                  Need follow-up
                </p>
              </div>
              <div 
                className="p-3 rounded-lg"
                style={{ backgroundColor: '#dc3545' + "20" }}
              >
                <Phone className="h-6 w-6" style={{ color: '#dc3545' }} />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white/60 backdrop-blur-sm border border-[#092d13]/20 shadow-lg">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Upcoming Appointments</p>
                <p className="text-2xl font-semibold text-gray-900 mt-1">
                  {upcomingAppointments.length}
                </p>
                <p className="text-xs text-gray-500 mt-1">
                  Scheduled ahead
                </p>
              </div>
              <div 
                className="p-3 rounded-lg"
                style={{ backgroundColor: '#4B7486' + "20" }}
              >
                <Calendar className="h-6 w-6" style={{ color: '#4B7486' }} />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white/60 backdrop-blur-sm border border-[#092d13]/20 shadow-lg">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Follow-ups Required</p>
                <p className="text-2xl font-semibold text-gray-900 mt-1">
                  {followUpRequired.length}
                </p>
                <p className="text-xs text-gray-500 mt-1">
                  Action needed
                </p>
              </div>
              <div 
                className="p-3 rounded-lg"
                style={{ backgroundColor: '#ffc107' + "20" }}
              >
                <AlertCircle className="h-6 w-6" style={{ color: '#ffc107' }} />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Content */}
      <Card className="bg-white/60 backdrop-blur-sm border border-[#092d13]/20 shadow-lg">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <CardHeader className="pb-4">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">

              <TabsList className="grid w-auto grid-cols-2">
                <TabsTrigger value="appointments" className="flex items-center space-x-2">
                  <Calendar className="h-4 w-4" />
                  <span>Appointments</span>
                </TabsTrigger>
                <TabsTrigger value="calls" className="flex items-center space-x-2">
                  <Phone className="h-4 w-4" />
                  <span>Call History</span>
                </TabsTrigger>
              </TabsList>
            </div>
          </CardHeader>

          <CardContent className="p-0">
            {/* Appointments Tab */}
            <TabsContent value="appointments" className="mt-0 p-0">
              <AppointmentManagement onViewPatientDetails={onViewPatientDetails} />
            </TabsContent>

            {/* Call History Tab */}
            <TabsContent value="calls" className="mt-0 p-0">
              <CallHistory onViewPatientDetails={onViewPatientDetails} />
            </TabsContent>
          </CardContent>
        </Tabs>
      </Card>
    </div>
  );
}