import { API_BASE_URL } from "@/lib/api";
import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Input } from "./ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Calendar } from "./ui/calendar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { 
  Search, 
  Filter, 
  User, 
  Calendar as CalendarIcon, 
  Clock, 
  Phone,
  MapPin,
  ChevronLeft,
  ChevronRight,
  Grid3X3,
  List,
  Video,
  UserCheck,
  AlertCircle
} from "lucide-react";

interface ScheduledAppointment {
  id: string;
  patientName: string;
  patientAge: number;
  patientPhone: string;
  subject: string;
  date: string;
  time: string;
  duration: number;
  type: "in-person" | "video" | "phone";
  status: "confirmed" | "checked-in" | "completed" | "cancelled";
  notes?: string;
}

interface ScheduledAppointmentsProps {
  onViewPatientDetails?: (patientName: string) => void;
}
// API fetcher
async function fetchAppointments() {
  try {
    const res = await fetch(`${API_BASE_URL}/doctor/appointments/scheduled`, {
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
export function ScheduledAppointments({ onViewPatientDetails }: ScheduledAppointmentsProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [filterType, setFilterType] = useState("all");
  const [filterStatus, setFilterStatus] = useState("all");
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  const [viewMode, setViewMode] = useState<"calendar" | "list">("list");
  const [currentWeek, setCurrentWeek] = useState(new Date());
  const [appointments, setAppointments] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
    useEffect(() => {
    fetchAppointments().then((apps) => {
      setAppointments(apps);
      setLoading(false);
    });
  }, []);
  // Mock scheduled appointments data
  const demo_appointments: ScheduledAppointment[] = [
    {
      id: "1",
      patientName: "Emily Rodriguez",
      patientAge: 34,
      patientPhone: "202-555-0142",
      subject: "Diabetes Follow-up",
      date: "2024-01-29",
      time: "09:00",
      duration: 30,
      type: "in-person",
      status: "confirmed",
      notes: "Bring latest glucose readings"
    },
    {
      id: "2",
      patientName: "Michael Chen",
      patientAge: 45,
      patientPhone: "202-555-0142",
      subject: "Hypertension Check",
      date: "2024-01-29",
      time: "10:30",
      duration: 20,
      type: "video",
      status: "confirmed"
    },
    {
      id: "3",
      patientName: "Sarah Johnson",
      patientAge: 28,
      patientPhone: "202-555-0142",
      subject: "Initial Consultation",
      date: "2024-01-29",
      time: "14:00",
      duration: 45,
      type: "in-person",
      status: "checked-in"
    },
    {
      id: "4",
      patientName: "David Wilson",
      patientAge: 52,
      patientPhone: "202-555-0142",
      subject: "Chest Pain Follow-up",
      date: "2024-01-30",
      time: "11:00",
      duration: 30,
      type: "in-person",
      status: "confirmed"
    },
    {
      id: "5",
      patientName: "Lisa Anderson",
      patientAge: 38,
      patientPhone: "202-555-0142",
      subject: "Anxiety Management",
      date: "2024-01-30",
      time: "15:30",
      duration: 25,
      type: "video",
      status: "confirmed"
    },
    {
      id: "6",
      patientName: "Robert Garcia",
      patientAge: 41,
      patientPhone: "202-555-0142",
      subject: "Annual Physical",
      date: "2024-01-31",
      time: "13:00",
      duration: 60,
      type: "in-person",
      status: "confirmed"
    }
  ];

  const filteredAppointments = appointments.filter(appointment => {
    const matchesSearch = appointment.patient_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          appointment.subject.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = filterType === "all" || appointment.type === filterType;
    const matchesStatus = filterStatus === "all" || appointment.status === filterStatus;
    
    return matchesSearch && matchesType && matchesStatus;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case "confirmed": return "bg-blue-100 text-blue-800";
      case "checked-in": return "bg-green-100 text-green-800";
      case "completed": return "bg-gray-100 text-gray-800";
      case "cancelled": return "bg-red-100 text-red-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "video": return <Video className="h-4 w-4" />;
      case "phone": return <Phone className="h-4 w-4" />;
      case "in-person": return <MapPin className="h-4 w-4" />;
      default: return <CalendarIcon className="h-4 w-4" />;
    }
  };

  const getWeekDays = (startDate: Date) => {
    const days = [];
    const start = new Date(startDate);
    const dayOfWeek = start.getDay();
    const diff = start.getDate() - dayOfWeek;
    const monday = new Date(start.setDate(diff));

    for (let i = 0; i < 7; i++) {
      const day = new Date(monday);
      day.setDate(monday.getDate() + i);
      days.push(day);
    }
    return days;
  };

  const getAppointmentsForDate = (date: Date) => {
    const dateString = date.toISOString().split('T')[0];
    return filteredAppointments.filter(apt => apt.date === dateString);
  };

  const timeSlots = [
    "09:00", "09:30", "10:00", "10:30", "11:00", "11:30",
    "12:00", "12:30", "13:00", "13:30", "14:00", "14:30",
    "15:00", "15:30", "16:00", "16:30", "17:00"
  ];

  const weekDays = getWeekDays(currentWeek);
  const dayNames = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

  return (
    <div className="p-6 space-y-6">
      {/* Search and Filters */}
      <div className="flex flex-col lg:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
          <Input
            placeholder="Search appointments..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>
        
        <div className="flex gap-2">
          <Select value={filterType} onValueChange={setFilterType}>
            <SelectTrigger className="w-40">
              <Filter className="h-4 w-4 mr-2" />
              <SelectValue placeholder="Type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Types</SelectItem>
              <SelectItem value="in-person">In-Person</SelectItem>
              <SelectItem value="video">Video Call</SelectItem>
              <SelectItem value="phone">Phone Call</SelectItem>
            </SelectContent>
          </Select>

          <Select value={filterStatus} onValueChange={setFilterStatus}>
            <SelectTrigger className="w-40">
              <UserCheck className="h-4 w-4 mr-2" />
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="confirmed">Confirmed</SelectItem>
              <SelectItem value="checked-in">Checked In</SelectItem>
              <SelectItem value="completed">Completed</SelectItem>
              <SelectItem value="cancelled">Cancelled</SelectItem>
            </SelectContent>
          </Select>

          <div className="flex rounded-lg border border-gray-200">
            <Button
              variant={viewMode === "list" ? "default" : "ghost"}
              size="sm"
              onClick={() => setViewMode("list")}
              className="rounded-r-none"
              style={viewMode === "list" ? { backgroundColor: '#4B7486' } : {}}
            >
              <List className="h-4 w-4" />
            </Button>
            <Button
              variant={viewMode === "calendar" ? "default" : "ghost"}
              size="sm"
              onClick={() => setViewMode("calendar")}
              className="rounded-l-none border-l"
              style={viewMode === "calendar" ? { backgroundColor: '#4B7486' } : {}}
            >
              <Grid3X3 className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>

      {/* View Toggle and Stats */}
      <div className="flex items-center justify-between">
        <p className="text-sm text-gray-600">
          {filteredAppointments.length} appointments scheduled
        </p>
        <div className="flex items-center space-x-2">
          <Badge variant="outline" className="flex items-center space-x-1">
            <UserCheck className="h-3 w-3" />
            <span>{appointments.filter(a => a.status === 'confirmed').length} confirmed</span>
          </Badge>
          <Badge variant="outline" className="flex items-center space-x-1">
            <AlertCircle className="h-3 w-3" />
            <span>{appointments.filter(a => a.status === 'checked-in').length} checked in</span>
          </Badge>
        </div>
      </div>

      {/* Content */}
      {viewMode === "list" ? (
        /* List View */
        <div className="space-y-4">
          {filteredAppointments.length === 0 ? (
            <Card className="border-0 shadow-sm">
              <CardContent className="flex flex-col items-center justify-center py-12">
                <CalendarIcon className="h-12 w-12 text-gray-400 mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">No appointments found</h3>
                <p className="text-gray-500 text-center">
                  {searchTerm || filterType !== 'all' || filterStatus !== 'all' 
                    ? 'No appointments match your current filters.' 
                    : 'No appointments scheduled yet.'
                  }
                </p>
              </CardContent>
            </Card>
          ) : (
            filteredAppointments.map((appointment) => (
              <Card key={appointment.id} className="border-0 shadow-sm">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <div 
                        className="p-3 rounded-lg"
                        style={{ backgroundColor: '#A4C086' + "20" }}
                      >
                        <User className="h-6 w-6" style={{ color: '#A4C086' }} />
                      </div>
                      
                      <div className="space-y-1">
                        <div className="flex items-center space-x-2">
                          <h3 className="font-semibold text-gray-900">{appointment.patient_name}</h3>

                        </div>
                        <p className="text-sm text-gray-600">{appointment.note}</p>
                        <div className="flex items-center space-x-4 text-xs text-gray-500">
                          <div className="flex items-center space-x-1">
                            <CalendarIcon className="h-3 w-3" />
                            <span>{new Date(appointment.date).toLocaleDateString()}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <Clock className="h-3 w-3" />
                            <span>{appointment.time} ({appointment.duration}min)</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            {getTypeIcon(appointment.type)}
                            <span className="capitalize">{appointment.type}</span>
                          </div>
                        </div>
                        {appointment.notes && (
                          <p className="text-xs text-gray-500 italic">Note: {appointment.note}</p>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center space-x-3">
                      <Badge className={`${getStatusColor(appointment.status)} capitalize`}>
                        {appointment.status}
                      </Badge>
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={() => {
                          console.log('View Details clicked for:', appointment.patient_name);
                          console.log('onViewPatientDetails function:', onViewPatientDetails);
                          onViewPatientDetails?.(appointment.patient_name);
                        }}
                      >
                        View Details
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))
          )}
        </div>
      ) : (
        /* Calendar View */
        <Card className="border-0 shadow-sm">
          <CardHeader className="pb-4">
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center space-x-2">
                <CalendarIcon className="h-5 w-5" style={{ color: '#4B7486' }} />
                <span>Weekly Schedule</span>
              </CardTitle>
              <div className="flex items-center space-x-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    const newWeek = new Date(currentWeek);
                    newWeek.setDate(newWeek.getDate() - 7);
                    setCurrentWeek(newWeek);
                  }}
                >
                  <ChevronLeft className="h-4 w-4" />
                </Button>
                <span className="font-medium px-4">
                  {weekDays[0].toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} - {weekDays[6].toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                </span>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    const newWeek = new Date(currentWeek);
                    newWeek.setDate(newWeek.getDate() + 7);
                    setCurrentWeek(newWeek);
                  }}
                >
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-8 gap-px bg-gray-200 rounded-lg overflow-hidden">
              {/* Header Row */}
              <div className="bg-gray-50 p-3 font-medium text-center text-gray-700 text-sm">
                Time
              </div>
              {weekDays.map((day, index) => (
                <div key={day.toISOString()} className="bg-gray-50 p-3 font-medium text-center text-gray-700 text-sm">
                  <div>{dayNames[index]}</div>
                  <div className="text-xs text-gray-500">{day.getDate()}</div>
                </div>
              ))}

              {/* Time Slots */}
              {timeSlots.map((time) => (
                <div key={time} className="contents">
                  <div className="bg-white p-3 text-sm text-gray-600 font-medium border-r">
                    {time}
                  </div>
                  {weekDays.map((day) => {
                    const dayAppointments = getAppointmentsForDate(day).filter(
                      apt => apt.time === time
                    );
                    return (
                      <div key={`${day.toISOString()}-${time}`} className="bg-white p-1 min-h-[60px] border-r border-b">
                        {dayAppointments.map((apt) => (
                          <div
                            key={apt.id}
                            className="p-2 rounded text-xs text-white mb-1 cursor-pointer hover:opacity-80"
                            style={{ backgroundColor: '#4B7486' }}
                            onClick={() => onViewPatientDetails?.(apt.patient_name)}
                          >
                            <div className="font-medium">{apt.patient_name}</div>
                            <div className="opacity-90">{apt.note}</div>
                          </div>
                        ))}
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}