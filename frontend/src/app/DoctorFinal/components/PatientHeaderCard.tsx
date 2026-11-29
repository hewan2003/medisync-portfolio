import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Badge } from "./ui/badge";
import { Card, CardContent } from "./ui/card";

export default function PatientHeaderCard({ patient }: { patient: any }) {
  
      const getStatusColor = (status: string) => {
    switch (status) {
      case "stable":
        return "#A4C086";
      case "critical":
        return "#dc3545";
      case "improving":
        return "#4B7486";
      case "attention":
        return "#ffc107";
      default:
        return "#A4C086";
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case "stable":
        return "Stable";
      case "critical":
        return "Critical";
      case "improving":
        return "Improving";
      case "attention":
        return "Needs Attention";
      default:
        return "Stable";
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  
  
    return (
    <Card className="bg-white shadow-sm border border-gray-200">
      <CardContent className="p-8">
        <div className="flex flex-col lg:flex-row items-start lg:items-center gap-8">
          {/* Avatar Section */}
          <div className="flex flex-col items-center lg:items-start">
            <Avatar className="h-32 w-32 mb-4">
              <AvatarImage src={patient.avatar} alt={patient.name} />
              <AvatarFallback 
                className="text-3xl"
                style={{ backgroundColor: '#4B7486', color: 'white' }}
              >
                {patient.name.split(" ").map((n: string) => n[0]).join("")}
              </AvatarFallback>
            </Avatar>
            <Badge 
              className="px-3 py-1"
              style={{ 
                backgroundColor: getStatusColor(patient.status) + "20", 
                color: getStatusColor(patient.status),
                border: `1px solid ${getStatusColor(patient.status)}`
              }}
            >
              {getStatusText(patient.status)}
            </Badge>
          </div>

          {/* Info Section */}
          <div className="flex-1 text-center lg:text-left">
            <div className="mb-6">
              <h1 className="text-4xl font-bold text-gray-900 mb-2">{patient.name}</h1>
              <p className="text-xl text-gray-600">
                {patient.age} years old • {patient.gender}
              </p>
            </div>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
              <InfoItem label="Blood Type" value={patient.bloodType} />
              <InfoItem label="Primary Condition" value={patient.condition} />
              <InfoItem label="Last Visit" value={formatDate(patient.lastVisit)} />
              <InfoItem label="Insurance Provider" value={patient.insuranceProvider} />
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function InfoItem({ label, value }: { label: string; value: string }) {
  return (
    <div className="text-center lg:text-left">
      <p className="text-sm text-gray-500 mb-1">{label}</p>
      <p className="font-semibold text-gray-900">{value}</p>
    </div>
  );
}
