import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Separator } from "./ui/separator";
import { 
  Calendar,
  User,
  FileText,
  AlertTriangle,
  Plus,
  Clock,
  Stethoscope,
  Activity
} from "lucide-react";

interface MedicalEvent {
  id: string;
  date: string;
  type: "visit" | "diagnosis" | "procedure" | "emergency" | "follow-up";
  title: string;
  description: string;
  doctor: string;
  location: string;
  severity?: "low" | "medium" | "high";
}

interface Allergy {
  id: string;
  allergen: string;
  reaction: string;
  severity: "mild" | "moderate" | "severe";
  dateIdentified: string;
}

interface FamilyHistory {
  id: string;
  relation: string;
  condition: string;
  ageOfOnset?: number;
  notes?: string;
}

interface PatientMedicalHistoryProps {
  patientId: string;
}

export function PatientMedicalHistory({ patientId }: PatientMedicalHistoryProps) {
  const medicalEvents: MedicalEvent[] = [
    {
      id: "1",
      date: "2024-01-15",
      type: "visit",
      title: "Routine Diabetes Check-up",
      description: "Regular monitoring of blood glucose levels and medication review. Patient showing good compliance with treatment plan.",
      doctor: "Dr. Sarah Johnson",
      location: "Cardiology Clinic",
      severity: "low"
    },
    {
      id: "2",
      date: "2023-12-10",
      type: "diagnosis",
      title: "Type 2 Diabetes Diagnosis",
      description: "Initial diagnosis following elevated HbA1c levels. Started on Metformin and dietary counseling.",
      doctor: "Dr. Michael Chen",
      location: "Internal Medicine",
      severity: "medium"
    },
    {
      id: "3",
      date: "2023-11-05",
      type: "visit",
      title: "Annual Physical Examination",
      description: "Comprehensive physical exam revealing elevated blood sugar levels. Referred for glucose tolerance test.",
      doctor: "Dr. Sarah Johnson",
      location: "Primary Care",
      severity: "low"
    },
    {
      id: "4",
      date: "2023-08-22",
      type: "emergency",
      title: "Emergency Room Visit",
      description: "Patient presented with chest pain and shortness of breath. ECG normal, diagnosed with anxiety attack.",
      doctor: "Dr. Emergency Staff",
      location: "Emergency Department",
      severity: "high"
    }
  ];

  const allergies: Allergy[] = [
    {
      id: "1",
      allergen: "Penicillin",
      reaction: "Skin rash, hives",
      severity: "moderate",
      dateIdentified: "2015-03-10"
    },
    {
      id: "2",
      allergen: "Shellfish",
      reaction: "Gastrointestinal upset",
      severity: "mild",
      dateIdentified: "2010-07-15"
    }
  ];

  const familyHistory: FamilyHistory[] = [
    {
      id: "1",
      relation: "Mother",
      condition: "Type 2 Diabetes",
      ageOfOnset: 55,
      notes: "Managed with medication and diet"
    },
    {
      id: "2",
      relation: "Father",
      condition: "Hypertension",
      ageOfOnset: 50,
      notes: "Controlled with ACE inhibitors"
    },
    {
      id: "3",
      relation: "Maternal Grandmother",
      condition: "Heart Disease",
      ageOfOnset: 70,
      notes: "Deceased at age 78"
    }
  ];

  const getEventTypeIcon = (type: string) => {
    switch (type) {
      case "visit":
        return <Stethoscope className="h-4 w-4" />;
      case "diagnosis":
        return <FileText className="h-4 w-4" />;
      case "procedure":
        return <Activity className="h-4 w-4" />;
      case "emergency":
        return <AlertTriangle className="h-4 w-4" />;
      case "follow-up":
        return <Clock className="h-4 w-4" />;
      default:
        return <FileText className="h-4 w-4" />;
    }
  };

  const getEventTypeColor = (type: string) => {
    switch (type) {
      case "visit":
        return "#4B7486";
      case "diagnosis":
        return "#092D13";
      case "procedure":
        return "#A4C086";
      case "emergency":
        return "#dc3545";
      case "follow-up":
        return "#4B7486";
      default:
        return "#4B7486";
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "mild":
        return "#A4C086";
      case "moderate":
        return "#ffc107";
      case "severe":
        return "#dc3545";
      default:
        return "#A4C086";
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
    <div className="space-y-6">
      {/* Timeline */}
      <Card className="border-0 shadow-sm">
        <CardHeader className="pb-4">
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center space-x-2">
              <Calendar className="h-5 w-5" style={{ color: '#4B7486' }} />
              <span>Medical Timeline</span>
            </CardTitle>
            <Button size="sm" style={{ backgroundColor: '#4B7486' }}>
              <Plus className="mr-2 h-4 w-4" />
              Add Event
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {medicalEvents.map((event, index) => (
              <div key={event.id} className="relative">
                {/* Timeline line */}
                {index < medicalEvents.length - 1 && (
                  <div 
                    className="absolute left-6 top-12 w-0.5 h-16 bg-gray-200"
                  />
                )}
                
                <div className="flex space-x-4">
                  {/* Timeline dot */}
                  <div 
                    className="flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center"
                    style={{ backgroundColor: getEventTypeColor(event.type) + "20" }}
                  >
                    <div style={{ color: getEventTypeColor(event.type) }}>
                      {getEventTypeIcon(event.type)}
                    </div>
                  </div>
                  
                  {/* Event content */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h4 className="font-semibold text-gray-900">{event.title}</h4>
                        <div className="flex items-center space-x-2 text-sm text-gray-600 mt-1">
                          <span>{formatDate(event.date)}</span>
                          <span>•</span>
                          <span>{event.doctor}</span>
                          <span>•</span>
                          <span>{event.location}</span>
                        </div>
                      </div>
                      <Badge 
                        variant="outline"
                        style={{ 
                          backgroundColor: getEventTypeColor(event.type) + "20",
                          color: getEventTypeColor(event.type),
                          borderColor: getEventTypeColor(event.type)
                        }}
                      >
                        {event.type.charAt(0).toUpperCase() + event.type.slice(1)}
                      </Badge>
                    </div>
                    <p className="text-sm text-gray-700">{event.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Allergies */}
        <Card className="border-0 shadow-sm">
          <CardHeader className="pb-4">
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center space-x-2">
                <AlertTriangle className="h-5 w-5" style={{ color: '#dc3545' }} />
                <span>Allergies & Reactions</span>
              </CardTitle>
              <Button size="sm" variant="outline">
                <Plus className="mr-2 h-4 w-4" />
                Add Allergy
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {allergies.map((allergy) => (
                <div key={allergy.id} className="p-4 rounded-lg border border-red-200 bg-red-50">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h4 className="font-semibold text-gray-900">{allergy.allergen}</h4>
                      <p className="text-sm text-gray-700 mt-1">{allergy.reaction}</p>
                      <p className="text-xs text-gray-500 mt-2">
                        Identified: {formatDate(allergy.dateIdentified)}
                      </p>
                    </div>
                    <Badge 
                      variant="outline"
                      style={{ 
                        backgroundColor: getSeverityColor(allergy.severity) + "20",
                        color: getSeverityColor(allergy.severity),
                        borderColor: getSeverityColor(allergy.severity)
                      }}
                    >
                      {allergy.severity}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Family History */}
        <Card className="border-0 shadow-sm">
          <CardHeader className="pb-4">
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center space-x-2">
                <User className="h-5 w-5" style={{ color: '#4B7486' }} />
                <span>Family History</span>
              </CardTitle>
              <Button size="sm" variant="outline">
                <Plus className="mr-2 h-4 w-4" />
                Add History
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {familyHistory.map((history) => (
                <div key={history.id} className="p-4 rounded-lg" style={{ backgroundColor: '#F9F9F9' }}>
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex-1">
                      <h4 className="font-semibold text-gray-900">{history.relation}</h4>
                      <p className="text-sm text-gray-700">{history.condition}</p>
                      {history.ageOfOnset && (
                        <p className="text-xs text-gray-500 mt-1">
                          Age of onset: {history.ageOfOnset} years
                        </p>
                      )}
                    </div>
                  </div>
                  {history.notes && (
                    <p className="text-sm text-gray-600 mt-2">{history.notes}</p>
                  )}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}