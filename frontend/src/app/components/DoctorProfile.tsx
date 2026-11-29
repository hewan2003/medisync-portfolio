import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Card, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";

interface DoctorProfileProps {
  name: string;
  specialty: string;
  avatar?: string;
  status: "available" | "busy" | "offline";
}

export function DoctorProfile({ 
  name = "Dr. Sarah Johnson", 
  specialty = "Cardiology", 
  avatar,
  status = "available" 
}: DoctorProfileProps) {
  const getStatusColor = () => {
    switch (status) {
      case "available":
        return "#A4C086";
      case "busy":
        return "#ff6b6b";
      case "offline":
        return "#6c757d";
      default:
        return "#A4C086";
    }
  };

  const getStatusText = () => {
    switch (status) {
      case "available":
        return "Available";
      case "busy":
        return "In Consultation";
      case "offline":
        return "Offline";
      default:
        return "Available";
    }
  };

  return (
    <Card className="border-0 shadow-sm" style={{ backgroundColor: '#F9F9F9' }}>
      <CardContent className="p-6">
        <div className="flex items-center space-x-4">
          <div className="relative">
            <Avatar className="h-16 w-16">
              <AvatarImage src={avatar} alt={name} />
              <AvatarFallback className="text-lg" style={{ backgroundColor: '#4B7486', color: 'white' }}>
                {name.split(' ').map(n => n[0]).join('')}
              </AvatarFallback>
            </Avatar>
            <div 
              className="absolute -bottom-1 -right-1 h-5 w-5 rounded-full border-2 border-white"
              style={{ backgroundColor: getStatusColor() }}
            />
          </div>
          <div className="flex-1">
            <h2 className="text-xl font-semibold text-gray-900">{name}</h2>
            <p className="text-gray-600">{specialty}</p>
            <Badge 
              variant="secondary" 
              className="mt-1"
              style={{ backgroundColor: getStatusColor(), color: 'white' }}
            >
              {getStatusText()}
            </Badge>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}