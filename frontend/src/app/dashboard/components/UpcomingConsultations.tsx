import { API_BASE_URL } from "@/lib/api";
import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Calendar, Clock, Video, Phone, MapPin, Star, BookOpen, X, Building } from "lucide-react";
import { ImageWithFallback } from './figma/ImageWithFallback';
import { useRouter } from "next/navigation";

// Interface for API response structure
interface Consultation {
  appointment_id: number;
  doctor_name: string;
  specialty?: string;
  date: string;
  time: string;
  type: string;
  hospital?: string;
  status?: string;
  duration?: string;
  notes?: string;
  doctor_image?: string;
}

export function UpcomingConsultations() {
  const router = useRouter();
  const [upcomingConsultations, setAppointments] = useState<Consultation[]>([]);
  const [cancelledConsultations, setCancelledConsultations] = useState<Set<number>>(new Set());
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchAppointments() {
      try {
        setLoading(true);
        const res = await fetch(`${API_BASE_URL}/patient/appointments/upcoming`, {
          credentials: 'include', // Add this for cookie authentication
        });
        
        if (!res.ok) {
          throw new Error(`Failed to fetch appointments: ${res.status}`);
        }
        
        const data = await res.json();
        console.log('Fetched appointments:', data); // Debug log
        setAppointments(data);
        setError(null);
      } catch (err) {
        console.error('Error fetching appointments:', err);
        setError(err instanceof Error ? err.message : 'Failed to load appointments');
        setAppointments([]); // Set empty array on error
      } finally {
        setLoading(false);
      }
    }
    
    fetchAppointments();
  }, []);

  const handleCancel = async (consultationId: number) => {
    try {
      const res = await fetch(`${API_BASE_URL}/appointments/${consultationId}/cancel`, {
        method: 'POST',
        credentials: 'include',
      });
      
      if (res.ok) {
        setCancelledConsultations(prev => new Set([...prev, consultationId]));
      } else {
        alert('Failed to cancel appointment');
      }
    } catch (err) {
      console.error('Error cancelling appointment:', err);
      alert('Failed to cancel appointment');
    }
  };

  const visibleConsultations = upcomingConsultations.filter(
    consultation => !cancelledConsultations.has(consultation.appointment_id)
  );

  if (loading) {
    return (
      <Card className="border-2 border-primary/20 bg-gradient-to-br from-primary/5 to-primary/10">
        <CardContent className="flex items-center justify-center py-8">
          <p>Loading appointments...</p>
        </CardContent>
      </Card>
    );
  }

  if (error) {
    return (
      <Card className="border-2 border-primary/20 bg-gradient-to-br from-primary/5 to-primary/10">
        <CardContent className="flex items-center justify-center py-8">
          <p className="text-destructive">Error: {error}</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="border-2 border-primary/20 bg-gradient-to-br from-primary/5 to-primary/10">
      <CardHeader className="pb-4">
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              <Calendar className="h-5 w-5 text-primary" />
              Upcoming Consultations
            </CardTitle>
            <p className="text-sm text-muted-foreground mt-1">Your scheduled appointments</p>
          </div>
          <Badge className="bg-primary/10 text-primary border-primary/20">
            {visibleConsultations.length} Scheduled
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {visibleConsultations.length === 0 ? (
          <div className="text-center py-8">
            <Calendar className="h-12 w-12 text-muted-foreground mx-auto mb-3" />
            <p className="text-muted-foreground">No upcoming consultations</p>
          </div>
        ) : (
          visibleConsultations.map((consultation, index) => (
            <div 
              key={consultation.appointment_id} 
              className={`bg-white rounded-xl p-5 shadow-sm border ${
                index === 0 ? 'border-primary/30 ring-2 ring-primary/10' : 'border-gray-200'
              }`}
            >
              {/* Header with Doctor Info */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-4">
                  <Avatar className="h-14 w-14 border-2 border-primary/20">
                    {consultation.doctor_image ? (
                      <ImageWithFallback
                        src={consultation.doctor_image}
                        alt={consultation.doctor_name}
                        className="h-full w-full object-cover"
                      />
                    ) : null}
                    <AvatarFallback>
                      {consultation.doctor_name?.split(' ').map(n => n[0]).join('') || 'DR'}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <h4 className="font-medium">{consultation.doctor_name || 'Unknown Doctor'}</h4>
                    <p className="text-sm text-primary font-medium">{consultation.specialty || 'General Practice'}</p>
                    <div className="flex items-center gap-3 mt-1">
                      <div className="flex items-center gap-1">
                        <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                        <span className="text-xs text-muted-foreground">4.8</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <BookOpen className="h-3 w-3 text-muted-foreground" />
                        <span className="text-xs text-muted-foreground">8+ years</span>
                      </div>
                    </div>
                  </div>
                </div>
                <Badge 
                  variant={consultation.status === "confirmed" ? "secondary" : "outline"}
                  className={consultation.status === "confirmed" ? "bg-primary/10 text-primary" : ""}
                >
                  {consultation.status || 'scheduled'}
                </Badge>
              </div>

              {/* Appointment Details */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-primary" />
                  <div>
                    <p className="text-sm font-medium">{consultation.date}</p>
                    <p className="text-xs text-muted-foreground">Date</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-accent-foreground" />
                  <div>
                    <p className="text-sm font-medium">{consultation.time}</p>
                    <p className="text-xs text-muted-foreground">{consultation.duration || '30 mins'}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  {consultation.type === "video" ? (
                    <Video className="h-4 w-4 text-primary" />
                  ) : consultation.type === "phone" ? (
                    <Phone className="h-4 w-4 text-accent-foreground" />
                  ) : (
                    <MapPin className="h-4 w-4 text-destructive" />
                  )}
                  <div>
                    <p className="text-sm font-medium capitalize">{consultation.type || 'video'}</p>
                    <p className="text-xs text-muted-foreground">Type</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Building className="h-4 w-4 text-primary" />
                  <div>
                    <p className="text-sm font-medium">Hospital</p>
                    <p className="text-xs text-muted-foreground">{consultation.hospital || 'Virtual'}</p>
                  </div>
                </div>
              </div>

              {/* Notes Section */}
              {consultation.notes && (
                <div className="bg-muted rounded-lg p-3 mb-4">
                  <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">Notes</p>
                  <p className="text-sm text-muted-foreground mt-1">{consultation.notes}</p>
                </div>
              )}

              {/* Action Buttons */}
              <div className="flex gap-2">
                {(consultation.type === "video" || !consultation.type) && (
                  <Button
                    size="sm"
                    className="flex-1"
                    onClick={async () => {
                      try {
                        const res = await fetch(`${API_BASE_URL}/appointment/join-meeting/${consultation.appointment_id}`, {
                          method: "GET",
                          credentials: 'include',
                        });
                        
                        if (!res.ok) {
                          throw new Error(`Failed to get meeting URL: ${res.status}`);
                        }

                        const data = await res.json();
                        console.log('Meeting data:', data);
                        
                        const meetingUrl = data.meeting_url || data.channel_name;
                        
                        if (!meetingUrl) {
                          throw new Error('No meeting URL received');
                        }

                        // Navigate to video call page
                        router.push(`/channel/${meetingUrl}`);
                      } catch (err) {
                        console.error('Join meeting error:', err);
                        alert(`Failed to join the meeting: ${err instanceof Error ? err.message : 'Unknown error'}`);
                      }
                    }}
                  >
                    <Video className="h-4 w-4 mr-2" />
                    Join Video Call
                  </Button>
                )}
                
                {consultation.type === "in-person" && (
                  <Button size="sm" variant="outline" className="flex-1">
                    <MapPin className="h-4 w-4 mr-2" />
                    Get Directions
                  </Button>
                )}
                
                <Button 
                  size="sm" 
                  variant="destructive"
                  onClick={() => handleCancel(consultation.appointment_id)}
                  className="bg-destructive hover:bg-destructive/90 text-destructive-foreground"
                >
                  <X className="h-4 w-4 mr-2" />
                  Cancel
                </Button>
              </div>
            </div>
          ))
        )}
      </CardContent>
    </Card>
  );
}
