import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Badge } from "./ui/badge";
import { Clock, MapPin, Phone, Video } from "lucide-react";
import { toast } from "sonner";

interface Appointment {
  id: string;
  patientName: string;
  patientAvatar?: string;
  time: string;
  date: string;
  type: "in-person" | "video" | "phone";
  location?: string;
  condition: string;
  duration: string;
}

interface UpcomingAppointmentProps {
  appointment?: Appointment;
}

export function UpcomingAppointment({ 
  appointment = {
    id: "1",
    patientName: "Emily Rodriguez",
    time: "2:30 PM",
    date: "Today",
    type: "video",
    condition: "Follow-up Consultation",
    duration: "30 min"
  }
}: UpcomingAppointmentProps) {
  const getTypeIcon = () => {
    switch (appointment.type) {
      case "video":
        return <Video className="h-4 w-4" />;
      case "phone":
        return <Phone className="h-4 w-4" />;
      case "in-person":
        return <MapPin className="h-4 w-4" />;
      default:
        return <Video className="h-4 w-4" />;
    }
  };

  const getTypeColor = () => {
    switch (appointment.type) {
      case "video":
        return "#4B7486";
      case "phone":
        return "#A4C086";
      case "in-person":
        return "#092D13";
      default:
        return "#4B7486";
    }
  };

  return (
    <Card className="border-0 shadow-sm">
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center justify-between">
          <span>Next Appointment</span>
          <Badge variant="outline" style={{ color: getTypeColor(), borderColor: getTypeColor() }}>
            {getTypeIcon()}
            <span className="ml-1 capitalize">{appointment.type.replace('-', ' ')}</span>
          </Badge>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center space-x-3">
          <Avatar className="h-12 w-12">
            <AvatarImage src={appointment.patientAvatar} alt={appointment.patientName} />
            <AvatarFallback style={{ backgroundColor: '#4B7486', color: 'white' }}>
              {appointment.patientName.split(' ').map(n => n[0]).join('')}
            </AvatarFallback>
          </Avatar>
          <div className="flex-1">
            <h4 className="font-semibold">{appointment.patientName}</h4>
            <p className="text-sm text-gray-600">{appointment.condition}</p>
          </div>
        </div>

        <div className="flex items-center space-x-4 text-sm text-gray-600">
          <div className="flex items-center space-x-1">
            <Clock className="h-4 w-4" />
            <span>{appointment.date} at {appointment.time}</span>
          </div>
          <div className="flex items-center space-x-1">
            <span>•</span>
            <span>{appointment.duration}</span>
          </div>
        </div>

        <div className="flex space-x-2 pt-2">
          <Button 
            size="sm" 
            className="flex-1"
            style={{ backgroundColor: '#4B7486' }}
            onClick={() => {
              if (appointment.type === "video") {
                toast.success("Opening video call...");
                // Could open video call interface
              } else if (appointment.type === "phone") {
                toast.info(`Calling ${appointment.patientName}...`);
              } else {
                toast.info("Appointment details opened");
              }
            }}
          >
            {appointment.type === "video" ? "Join Meeting" : appointment.type === "phone" ? "Call Patient" : "View Details"}
          </Button>
          <Button 
            size="sm" 
            variant="outline" 
            className="flex-1"
            onClick={() => {
              toast.info(`Reschedule options for ${appointment.patientName} appointment`);
              // Could open reschedule modal
            }}
          >
            Reschedule
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}