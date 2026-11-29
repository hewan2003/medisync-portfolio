import { API_BASE_URL } from "@/lib/api";
import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Input } from "./ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Separator } from "./ui/separator";
import { 
  Search, 
  Filter, 
  User, 
  Calendar, 
  Clock, 
  FileText,
  Check,
  X,
  ChevronDown,
  AlertCircle,
  Phone,
  Mail
} from "lucide-react";
import { toast } from "sonner";

interface AppointmentRequest {
  id: string;
  patientName: string;
  patientAge: number;
  patientPhone: string;
  patientEmail: string;
  subject: string;
  requestedDate: string;
  requestedTime: string;
  priority: "high" | "medium" | "low";
  reason: string;
  duration: number; // in minutes
  isNewPatient: boolean;
  requestedOn: string;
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
export function AppointmentRequests() {
  const [searchTerm, setSearchTerm] = useState("");
  const [filterPriority, setFilterPriority] = useState("all");
  const [filterDate, setFilterDate] = useState("all");
  const [processingId, setProcessingId] = useState<string | null>(null);
  const [appointments, setAppointments] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
    useEffect(() => {
    fetchAppointments().then((apps) => {
      setAppointments(apps);
      setLoading(false);
    });
  }, []);
  // Mock appointment requests data
  const [requests, setRequests] = useState<AppointmentRequest[]>([
    {
      id: "1",
      patientName: "Emily Rodriguez",
      patientAge: 34,
      patientPhone: "202-555-0142",
      patientEmail: "emily.r@example.com",
      subject: "Diabetes Follow-up",
      requestedDate: "2024-01-30",
      requestedTime: "10:00",
      priority: "high",
      reason: "Experiencing unusual glucose readings and needs medication adjustment",
      duration: 30,
      isNewPatient: false,
      requestedOn: "2024-01-26"
    },
    {
      id: "2",
      patientName: "Michael Chen",
      patientAge: 45,
      patientPhone: "202-555-0142",
      patientEmail: "m.chen@example.com",
      subject: "Hypertension Check",
      requestedDate: "2024-01-29",
      requestedTime: "14:30",
      priority: "medium",
      reason: "Regular blood pressure monitoring and medication review",
      duration: 20,
      isNewPatient: false,
      requestedOn: "2024-01-25"
    },
    {
      id: "3",
      patientName: "Sarah Johnson",
      patientAge: 28,
      patientPhone: "202-555-0142",
      patientEmail: "sarah.j@example.com",
      subject: "Initial Consultation",
      requestedDate: "2024-01-31",
      requestedTime: "09:00",
      priority: "medium",
      reason: "New patient consultation for general health assessment",
      duration: 45,
      isNewPatient: true,
      requestedOn: "2024-01-24"
    },
    {
      id: "4",
      patientName: "David Wilson",
      patientAge: 52,
      patientPhone: "202-555-0142",
      patientEmail: "d.wilson@example.com",
      subject: "Urgent Chest Pain",
      requestedDate: "2024-01-28",
      requestedTime: "11:00",
      priority: "high",
      reason: "Experiencing chest discomfort and shortness of breath",
      duration: 30,
      isNewPatient: false,
      requestedOn: "2024-01-27"
    },
    {
      id: "5",
      patientName: "Lisa Anderson",
      patientAge: 38,
      patientPhone: "202-555-0142",
      patientEmail: "lisa.a@example.com",
      subject: "Anxiety Management",
      requestedDate: "2024-02-01",
      requestedTime: "15:00",
      priority: "low",
      reason: "Follow-up for anxiety treatment and medication effectiveness",
      duration: 25,
      isNewPatient: false,
      requestedOn: "2024-01-23"
    },
    {
      id: "6",
      patientName: "Robert Garcia",
      patientAge: 41,
      patientPhone: "202-555-0142",
      patientEmail: "r.garcia@example.com",
      subject: "Annual Physical",
      requestedDate: "2024-02-02",
      requestedTime: "13:00",
      priority: "low",
      reason: "Annual health checkup and routine screening",
      duration: 60,
      isNewPatient: false,
      requestedOn: "2024-01-22"
    }
  ]);

    const formatDuration = (seconds: any) => {
      seconds = Number(seconds)
      if (seconds === 0) return "No duration";
      const mins = Math.floor(seconds / 60);
      const secs = seconds % 60;
      return `${mins}:${secs.toString().padStart(2, '0')}`;
    };

  const filteredRequests = appointments.filter(request => {
    const matchesSearch = request.patient_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          request.subject.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesPriority = filterPriority === "all" || request.priority === filterPriority;
    const matchesDate = filterDate === "all" || 
                       (filterDate === "today" && request.requestedDate === new Date().toISOString().split('T')[0]) ||
                       (filterDate === "week" && new Date(request.requestedDate) <= new Date(Date.now() + 7 * 24 * 60 * 60 * 1000));
    
    return matchesSearch && matchesPriority && matchesDate;
  });

  const handleApprove = async (requestId: string) => {
    setProcessingId(requestId);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setRequests(appointments.filter(req => req.id !== requestId));
      toast.success("Appointment approved and scheduled");
    } catch (error) {
      toast.error("Failed to approve appointment");
    } finally {
      setProcessingId(null);
    }
  };

  const handleReject = async (requestId: string) => {
    setProcessingId(requestId);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setRequests(requests.filter(req => req.id !== requestId));
      toast.success("Appointment request rejected");
    } catch (error) {
      toast.error("Failed to reject appointment");
    } finally {
      setProcessingId(null);
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high": return "bg-red-100 text-red-800";
      case "medium": return "bg-yellow-100 text-yellow-800";
      case "low": return "bg-green-100 text-green-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const getPriorityIcon = (priority: string) => {
    switch (priority) {
      case "high": return <AlertCircle className="h-3 w-3" />;
      case "medium": return <Clock className="h-3 w-3" />;
      case "low": return <Check className="h-3 w-3" />;
      default: return null;
    }
  };

  return (
    <div className="p-6 space-y-6">
      {/* Search and Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
          <Input
            placeholder="Search by patient name or subject..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>
        
        <div className="flex gap-2">
          <Select value={filterPriority} onValueChange={setFilterPriority}>
            <SelectTrigger className="w-40">
              <Filter className="h-4 w-4 mr-2" />
              <SelectValue placeholder="Priority" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Priorities</SelectItem>
              <SelectItem value="high">High Priority</SelectItem>
              <SelectItem value="medium">Medium Priority</SelectItem>
              <SelectItem value="low">Low Priority</SelectItem>
            </SelectContent>
          </Select>

          <Select value={filterDate} onValueChange={setFilterDate}>
            <SelectTrigger className="w-40">
              <Calendar className="h-4 w-4 mr-2" />
              <SelectValue placeholder="Date" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Dates</SelectItem>
              <SelectItem value="today">Today</SelectItem>
              <SelectItem value="week">This Week</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Results Count */}
      <div className="flex items-center justify-between">
        <p className="text-sm text-gray-600">
          Showing {filteredRequests.length} of {appointments.length} appointment requests
        </p>
        {appointments.length > 0 && (
          <Badge variant="outline" className="flex items-center space-x-1">
            <AlertCircle className="h-3 w-3" />
            <span>{requests.filter(r => r.priority === 'high').length} high priority</span>
          </Badge>
        )}
      </div>

      {/* Appointment Requests */}
      <div className="space-y-4">
        {filteredRequests.length === 0 ? (
          <Card className="border-0 shadow-sm">
            <CardContent className="flex flex-col items-center justify-center py-12">
              <Calendar className="h-12 w-12 text-gray-400 mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">No appointment requests</h3>
              <p className="text-gray-500 text-center">
                {searchTerm || filterPriority !== 'all' || filterDate !== 'all' 
                  ? 'No requests match your current filters.' 
                  : 'All caught up! No new appointment requests to review.'
                }
              </p>
            </CardContent>
          </Card>
        ) : (
          filteredRequests.map((request) => (
            <Card key={request.id} className="border-0 shadow-sm">
              <CardContent className="p-6">
                <div className="space-y-4">
                  {/* Header Row */}
                  <div className="flex items-start justify-between">
                    <div className="flex items-start space-x-4">
                      <div 
                        className="p-3 rounded-lg"
                        style={{ backgroundColor: '#A4C086' + "20" }}
                      >
                        <User className="h-6 w-6" style={{ color: '#A4C086' }} />
                      </div>
                      
                      <div className="space-y-1">
                        <div className="flex items-center space-x-2">
                          <h3 className="font-semibold text-gray-900">{request.patient_name}</h3>
                          <Badge variant="outline" className="text-xs">
                            {request.patientAge}
                          </Badge>
                          {request.isNewPatient && (
                            <Badge variant="secondary" className="text-xs">
                              New Patient
                            </Badge>
                          )}
                        </div>
                        <p className="text-sm text-gray-600">{request.subject}</p>
                        <div className="flex items-center space-x-4 text-xs text-gray-500">
                          <div className="flex items-center space-x-1">
                            <span>{request.patientPhone}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <span>{request.patientEmail}</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center space-x-2">
                      <Badge className={`${getPriorityColor(request.priority)} flex items-center space-x-1`}>
                        {getPriorityIcon(request.priority)}
                        <span className="capitalize">{request.priority}</span>
                      </Badge>
                    </div>
                  </div>

                  {/* Details */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 py-3 border-t border-gray-100">
                    <div className="space-y-1">
                      <p className="text-xs text-gray-500 uppercase tracking-wider">Requested Date & Time</p>
                      <div className="flex items-center space-x-2">
                        <Calendar className="h-4 w-4 text-gray-400" />
                        <span className="text-sm font-medium">
                          {new Date(request.date).toLocaleDateString()}
                        </span>
                        <Clock className="h-4 w-4 text-gray-400" />
                        <span className="text-sm font-medium">
                          {request.time}
                        </span>
                      </div>
                      <p className="text-xs text-gray-500">
                        Duration: {formatDuration(request.duration)} minutes
                      </p>
                    </div>

                    <div className="space-y-1">
                      <p className="text-xs text-gray-500 uppercase tracking-wider">Reason for Visit</p>
                      <p className="text-sm text-gray-700">{request.note}</p>
                    </div>

                    <div className="space-y-1">
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center justify-end space-x-3 pt-2 border-t border-gray-100">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleReject(request.id)}
                      disabled={processingId === request.id}
                      className="border-red-200 text-red-600 hover:bg-red-50"
                    >
                      <X className="mr-2 h-4 w-4" />
                      {processingId === request.id ? "Rejecting..." : "Reject"}
                    </Button>
                    
                    <Button
                      size="sm"
                      onClick={() => handleApprove(request.id)}
                      disabled={processingId === request.id}
                      style={{ backgroundColor: '#4B7486' }}
                      className="text-white hover:opacity-90"
                    >
                      <Check className="mr-2 h-4 w-4" />
                      {processingId === request.id ? "Approving..." : "Approve"}
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  );
}