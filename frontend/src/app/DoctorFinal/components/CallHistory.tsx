import { API_BASE_URL } from "@/lib/api";
import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Input } from "./ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { 
  Search, 
  Filter, 
  Phone, 
  PhoneCall,
  PhoneIncoming,
  PhoneOutgoing,
  PhoneMissed,
  Clock, 
  Calendar,
  User,
  UserPlus,
  Video,
  MessageSquare,
  MoreVertical,
  Download,
  Eye,
  PlayCircle,
  PauseCircle,
  VolumeX,
  Volume2
} from "lucide-react";
import { toast } from "sonner";

interface CallRecord {
  id: string;
  patientName: string;
  patientId: string;
  patientPhone: string;
  callType: "incoming" | "outgoing" | "missed" | "video";
  duration: number; // in seconds
  date: string;
  time: string;
  status: "completed" | "missed" | "busy" | "no-answer" | "declined";
  notes?: string;
  recordingUrl?: string;
  callReason: string;
  followUpRequired: boolean;
  isEmergency: boolean;
}

interface CallHistoryProps {
  onViewPatientDetails?: (patientName: string) => void;
}

// API fetcher
async function fetchAppointments() {
  try {
    const res = await fetch(`${API_BASE_URL}/doctor/call_history`, {
      method: "GET",
      headers: { "Content-Type": "application/json" },
      credentials: "include", // keep if using cookie-based auth
    });

    if (!res.ok) throw new Error("Failed to fetch appointments");
    const data = await res.json();
    return data.call_history;
  } catch (err) {
    console.error(err);
    return [];
  }
}

export function CallHistory({ onViewPatientDetails }: CallHistoryProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [filterType, setFilterType] = useState("all");
  const [filterStatus, setFilterStatus] = useState("all");
  const [filterDate, setFilterDate] = useState("all");
  const [activeTab, setActiveTab] = useState("recent");
  const [playingRecording, setPlayingRecording] = useState<string | null>(null);
  const [callHistory, setCallHistory] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
    useEffect(() => {
    fetchAppointments().then((apps) => {
      setCallHistory(apps);
      setLoading(false);
    });
  }, []);
  // Mock call history data
  const [callHistoryy, setCallHistoryy] = useState<CallRecord[]>([
    {
      id: "1",
      patientName: "Emily Rodriguez",
      patientId: "patient-1",
      patientPhone: "202-555-0142",
      callType: "incoming",
      duration: 1245, // 20 minutes 45 seconds
      date: "2024-01-29",
      time: "09:15",
      status: "completed",
      notes: "Patient called about unusual glucose readings. Advised to increase monitoring frequency and schedule follow-up.",
      recordingUrl: "recording-1.mp3",
      callReason: "Diabetes management concern",
      followUpRequired: true,
      isEmergency: false
    },
    {
      id: "2", 
      patientName: "Michael Chen",
      patientId: "patient-2",
      patientPhone: "202-555-0142",
      callType: "outgoing",
      duration: 432, // 7 minutes 12 seconds
      date: "2024-01-29",
      time: "14:22",
      status: "completed",
      notes: "Follow-up call regarding blood pressure medication adjustment. Patient tolerating new dosage well.",
      callReason: "Medication follow-up",
      followUpRequired: false,
      isEmergency: false
    },
    {
      id: "3",
      patientName: "Sarah Johnson",
      patientId: "patient-3", 
      patientPhone: "202-555-0142",
      callType: "video",
      duration: 1875, // 31 minutes 15 seconds
      date: "2024-01-28",
      time: "16:00",
      status: "completed",
      notes: "Video consultation for initial assessment. Reviewed symptoms and medical history. Scheduled in-person follow-up.",
      recordingUrl: "video-recording-3.mp4",
      callReason: "Initial consultation",
      followUpRequired: true,
      isEmergency: false
    },
    {
      id: "4",
      patientName: "David Wilson",
      patientId: "patient-4",
      patientPhone: "202-555-0142", 
      callType: "incoming",
      duration: 0,
      date: "2024-01-28",
      time: "11:45",
      status: "missed",
      callReason: "Unknown - missed call",
      followUpRequired: true,
      isEmergency: true
    },
    {
      id: "5",
      patientName: "Lisa Anderson",
      patientId: "patient-5",
      patientPhone: "202-555-0142",
      callType: "outgoing",
      duration: 678, // 11 minutes 18 seconds
      date: "2024-01-27",
      time: "13:30",
      status: "completed",
      notes: "Check-in call regarding anxiety management. Patient reports improvement with current medication.",
      callReason: "Mental health follow-up",
      followUpRequired: false,
      isEmergency: false
    },
    {
      id: "6",
      patientName: "Robert Garcia",
      patientId: "patient-6",
      patientPhone: "202-555-0142",
      callType: "incoming",
      duration: 234, // 3 minutes 54 seconds
      date: "2024-01-27",
      time: "10:15",
      status: "completed",
      notes: "Quick question about pre-operative instructions. All concerns addressed.",
      callReason: "Pre-operative inquiry",
      followUpRequired: false,
      isEmergency: false
    },
    {
      id: "7",
      patientName: "Maria Santos",
      patientId: "patient-7",
      patientPhone: "202-555-0142",
      callType: "video",
      duration: 956, // 15 minutes 56 seconds
      date: "2024-01-26",
      time: "15:45",
      status: "completed",
      notes: "Telemedicine consultation for skin concern. Photos reviewed, prescribed topical treatment.",
      recordingUrl: "video-recording-7.mp4",
      callReason: "Dermatology consultation",
      followUpRequired: true,
      isEmergency: false
    },
    {
      id: "8",
      patientName: "James Thompson",
      patientId: "patient-8",
      patientPhone: "202-555-0142",
      callType: "outgoing",
      duration: 0,
      date: "2024-01-26",
      time: "09:30",
      status: "no-answer",
      callReason: "Lab results discussion",
      followUpRequired: true,
      isEmergency: false
    }
  ]);

  const filteredCalls = callHistory.filter(call => {
    const matchesSearch = call.patient_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          call.note.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesType = filterType === "all" || call.callType === filterType;
    const matchesStatus = filterStatus === "all" || call.status === filterStatus;
    const matchesDate = filterDate === "all" || 
                       (filterDate === "today" && call.date === new Date().toISOString().split('T')[0]) ||
                       (filterDate === "week" && new Date(call.date) >= new Date(Date.now() - 7 * 24 * 60 * 60 * 1000));
    
    return matchesSearch && matchesType && matchesStatus && matchesDate;
  });

  const getCallIcon = (type: string, status: string) => {
    if (status === "missed") return <PhoneMissed className="h-4 w-4 text-red-600" />;
    
    switch (type) {
      case "incoming": return <PhoneIncoming className="h-4 w-4 text-green-600" />;
      case "outgoing": return <PhoneOutgoing className="h-4 w-4 text-blue-600" />;
      case "video": return <Video className="h-4 w-4 text-purple-600" />;
      default: return <Phone className="h-4 w-4 text-gray-600" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed": return "bg-green-100 text-green-800";
      case "missed": return "bg-red-100 text-red-800";
      case "busy": return "bg-yellow-100 text-yellow-800";
      case "no-answer": return "bg-orange-100 text-orange-800";
      case "declined": return "bg-gray-100 text-gray-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const formatDuration = (seconds: any) => {
    seconds = Number(seconds)
    if (seconds === 0) return "No duration";
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const handleCallPatient = (patientPhone: string, patientName: string) => {
    toast.success(`Initiating call to ${patientName}`, {
      description: `Calling ${patientPhone}...`
    });
  };

  const handlePlayRecording = (recordingId: string) => {
    if (playingRecording === recordingId) {
      setPlayingRecording(null);
      toast.info("Recording stopped");
    } else {
      setPlayingRecording(recordingId);
      toast.info("Playing recording...");
    }
  };

  const handleExportHistory = () => {
    toast.success("Call history export initiated", {
      description: "Your call history will be downloaded as a CSV file."
    });
  };

  const emergencyCalls = callHistory.filter(call => call.isEmergency);
  const followUpRequired = callHistory.filter(call => call.followUpRequired);
  const missedCalls = callHistory.filter(call => call.status === "missed");

  const todaysCalls = callHistory.filter(call => 
    call.date === new Date().toISOString().split('T')[0]
  );

  return (
    <div className="space-y-6">
      {/* Quick Stats */}

      {/* Main Call History */}
      <Card className="bg-white/60 backdrop-blur-sm border border-[#092d13]/20 shadow-lg">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <CardHeader className="pb-4">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
              <CardTitle className="flex items-center space-x-2">
                <Phone className="h-6 w-6" style={{ color: '#4B7486' }} />
                <span>Call History Management</span>
              </CardTitle>
              <div className="flex items-center space-x-2">
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={handleExportHistory}
                >
                  <Download className="mr-2 h-4 w-4" />
                  Export
                </Button>
                <TabsList className="grid w-auto grid-cols-3">
                  <TabsTrigger value="recent">Recent</TabsTrigger>
                  <TabsTrigger value="missed">Missed</TabsTrigger>
                  <TabsTrigger value="recordings">Recordings</TabsTrigger>
                </TabsList>
              </div>
            </div>
          </CardHeader>

          <CardContent className="p-0">
            {/* Search and Filters */}
            <div className="p-6 border-b">
              <div className="flex flex-col lg:flex-row gap-4">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <Input
                    placeholder="Search calls by patient name, phone, or reason..."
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
                      <SelectItem value="incoming">Incoming</SelectItem>
                      <SelectItem value="outgoing">Outgoing</SelectItem>
                      <SelectItem value="video">Video Calls</SelectItem>
                    </SelectContent>
                  </Select>

                  <Select value={filterStatus} onValueChange={setFilterStatus}>
                    <SelectTrigger className="w-40">
                      <SelectValue placeholder="Status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Status</SelectItem>
                      <SelectItem value="completed">Completed</SelectItem>
                      <SelectItem value="missed">Missed</SelectItem>
                      <SelectItem value="no-answer">No Answer</SelectItem>
                    </SelectContent>
                  </Select>

                  <Select value={filterDate} onValueChange={setFilterDate}>
                    <SelectTrigger className="w-40">
                      <Calendar className="h-4 w-4 mr-2" />
                      <SelectValue placeholder="Date" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Time</SelectItem>
                      <SelectItem value="today">Today</SelectItem>
                      <SelectItem value="week">This Week</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>

            {/* Recent Calls Tab */}
            <TabsContent value="recent" className="mt-0">
              <div className="space-y-1">
                {filteredCalls.length === 0 ? (
                  <div className="flex flex-col items-center justify-center py-12">
                    <Phone className="h-12 w-12 text-gray-400 mb-4" />
                    <h3 className="text-lg font-medium text-gray-900 mb-2">No calls found</h3>
                    <p className="text-gray-500 text-center">
                      {searchTerm ? 'No calls match your search criteria.' : 'No call history available.'}
                    </p>
                  </div>
                ) : (
                  filteredCalls.map((call) => (
                    <div 
                      key={call.id} 
                      className="flex items-center justify-between p-4 hover:bg-gray-50 border-b border-gray-100 last:border-0"
                    >
                      <div className="flex items-center space-x-4">
                        <div className="flex-shrink-0">
                          {getCallIcon(call.callType, call.status)}
                        </div>
                        
                        <Avatar className="h-10 w-10">
                          <AvatarFallback style={{ backgroundColor: '#A4C086', color: 'white' }}>
                            {call.patient_name.split(' ').map(n => n[0]).join('')}
                          </AvatarFallback>
                        </Avatar>
                        
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center space-x-2 mb-1">
                            <h4 className="font-medium text-gray-900">{call.patient_name}</h4>
                            {call.isEmergency && (
                              <Badge variant="destructive" className="text-xs">Emergency</Badge>
                            )}
                            {call.followUpRequired && (
                              <Badge variant="outline" className="text-xs">Follow-up</Badge>
                            )}
                          </div>
                          <p className="text-sm text-gray-600 mb-1">{call.note}</p>
                          <div className="flex items-center space-x-4 text-xs text-gray-500">
                            <span>{formatDate(call.date)} at {call.time}</span>
                            <span>•</span>
                            <span>{formatDuration(call.duration_minutes)} mins</span>
                          </div>
                          {call.notes && (
                            <p className="text-xs text-gray-500 mt-1 line-clamp-2">{call.notes}</p>
                          )}
                        </div>
                      </div>

                      <div className="flex items-center space-x-2">
                        <Badge className={`${getStatusColor(call.status)} capitalize`}>
                        </Badge>
                        
                        {call.recordingUrl && (
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handlePlayRecording(call.id)}
                          >
                            {playingRecording === call.id ? (
                              <PauseCircle className="h-4 w-4" />
                            ) : (
                              <PlayCircle className="h-4 w-4" />
                            )}
                          </Button>
                        )}
                        
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => onViewPatientDetails?.(call.patientName)}
                        >
                          <Eye className="h-4 w-4" />
                        </Button>
                        
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleCallPatient(call.patientPhone, call.patientName)}
                        >
                          <Phone className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </TabsContent>

            {/* Missed Calls Tab */}
            <TabsContent value="missed" className="mt-0">
              <div className="space-y-1">
                {missedCalls.map((call) => (
                  <div 
                    key={call.id} 
                    className="flex items-center justify-between p-4 hover:bg-red-50 border-b border-gray-100 last:border-0"
                  >
                    <div className="flex items-center space-x-4">
                      <PhoneMissed className="h-4 w-4 text-red-600" />
                      
                      <Avatar className="h-10 w-10">
                        <AvatarFallback style={{ backgroundColor: '#dc3545', color: 'white' }}>
                          {call.patientName.split(' ').map(n => n[0]).join('')}
                        </AvatarFallback>
                      </Avatar>
                      
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center space-x-2 mb-1">
                          <h4 className="font-medium text-gray-900">{call.patientName}</h4>
                          {call.isEmergency && (
                            <Badge variant="destructive" className="text-xs">Emergency</Badge>
                          )}
                        </div>
                        <p className="text-sm text-gray-600 mb-1">Missed call</p>
                        <div className="flex items-center space-x-4 text-xs text-gray-500">
                          <span>{call.patientPhone}</span>
                          <span>•</span>
                          <span>{formatDate(call.date)} at {call.time}</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center space-x-2">
                      <Button
                        size="sm"
                        onClick={() => handleCallPatient(call.patientPhone, call.patientName)}
                        className="bg-[#4B7486] hover:bg-[#4B7486]/80 text-white"
                      >
                        <Phone className="mr-2 h-4 w-4" />
                        Call Back
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </TabsContent>

            {/* Recordings Tab */}
            <TabsContent value="recordings" className="mt-0">
              <div className="space-y-1">
                {callHistory.filter(call => call.recordingUrl).map((call) => (
                  <div 
                    key={call.id} 
                    className="flex items-center justify-between p-4 hover:bg-gray-50 border-b border-gray-100 last:border-0"
                  >
                    <div className="flex items-center space-x-4">
                      <div className="flex-shrink-0">
                        {call.callType === "video" ? (
                          <Video className="h-4 w-4 text-purple-600" />
                        ) : (
                          <Phone className="h-4 w-4 text-blue-600" />
                        )}
                      </div>
                      
                      <Avatar className="h-10 w-10">
                        <AvatarFallback style={{ backgroundColor: '#4B7486', color: 'white' }}>
                          {call.patientName.split(' ').map(n => n[0]).join('')}
                        </AvatarFallback>
                      </Avatar>
                      
                      <div className="flex-1 min-w-0">
                        <h4 className="font-medium text-gray-900 mb-1">{call.patientName}</h4>
                        <p className="text-sm text-gray-600 mb-1">{call.callReason}</p>
                        <div className="flex items-center space-x-4 text-xs text-gray-500">
                          <span>{formatDate(call.date)} at {call.time}</span>
                          <span>•</span>
                          <span>{formatDuration(call.duration)}</span>
                          <span>•</span>
                          <span>{call.callType === "video" ? "Video Recording" : "Audio Recording"}</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center space-x-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handlePlayRecording(call.id)}
                      >
                        {playingRecording === call.id ? (
                          <>
                            <PauseCircle className="mr-2 h-4 w-4" />
                            Pause
                          </>
                        ) : (
                          <>
                            <PlayCircle className="mr-2 h-4 w-4" />
                            Play
                          </>
                        )}
                      </Button>
                      
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => toast.info("Recording download initiated")}
                      >
                        <Download className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </TabsContent>
          </CardContent>
        </Tabs>
      </Card>
    </div>
  );
}