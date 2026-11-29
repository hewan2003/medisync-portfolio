import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Separator } from "./ui/separator";
import { 
  ArrowLeft,
  Phone,
  Mail,
  MapPin,
  Calendar,
  User,
  Heart,
  Activity,
  FileText,
  TestTube,
  Brain,
  Edit,
  MessageSquare
} from "lucide-react";
import { PatientMedicalHistory } from "./PatientMedicalHistory";
import { PatientDiagnosisPrescriptions } from "./PatientDiagnosisPrescriptions";
import { PatientLabResults } from "./PatientLabResults";
import { PatientGlucoseMonitoring } from "./PatientGlucoseMonitoring";
import { PatientAIInsights } from "./PatientAIInsights";

interface PatientData {
  id: string;
  name: string;
  age: number;
  gender: "male" | "female";
  dateOfBirth: string;
  bloodType: string;
  condition: string;
  status: "stable" | "critical" | "improving" | "attention";
  avatar?: string;
  contactInfo: {
    phone: string;
    email: string;
    address: string;
  };
  emergencyContact: {
    name: string;
    relationship: string;
    phone: string;
  };
  insuranceProvider: string;
  lastVisit: string;
  nextAppointment?: string;
}

interface PatientProfileProps {
  patient?: PatientData;
  onBack?: () => void;
}

export function PatientProfile({ 
  patient = {
    id: "1",
    name: "Emily Rodriguez",
    age: 34,
    gender: "female",
    dateOfBirth: "1990-03-15",
    bloodType: "A+",
    condition: "Type 2 Diabetes",
    status: "stable",
    contactInfo: {
      phone: "202-555-0142",
      email: "emily.rodriguez@example.com",
      address: "123 Main St, Springfield, IL 62701"
    },
    emergencyContact: {
      name: "Carlos Rodriguez",
      relationship: "Spouse",
      phone: "202-555-0142"
    },
    insuranceProvider: "Blue Cross Blue Shield",
    lastVisit: "2024-01-15",
    nextAppointment: "2024-02-01"
  },
  onBack
}: PatientProfileProps) {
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
    <div className="flex h-full bg-gray-50">
      {/* Patient Summary Sidebar */}
      <div className="w-80 bg-white border-r border-gray-200 flex flex-col">
        {/* Header */}
        <div className="p-6 border-b border-gray-200">
          <Button
            variant="ghost"
            size="sm"
            onClick={onBack}
            className="mb-4 -ml-2"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Patients
          </Button>
          
          <div className="text-center">
            <Avatar className="h-24 w-24 mx-auto mb-4">
              <AvatarImage src={patient.avatar} alt={patient.name} />
              <AvatarFallback 
                className="text-2xl"
                style={{ backgroundColor: '#4B7486', color: 'white' }}
              >
                {patient.name.split(' ').map(n => n[0]).join('')}
              </AvatarFallback>
            </Avatar>
            <h2 className="text-xl font-semibold text-gray-900">{patient.name}</h2>
            <p className="text-gray-600">{patient.age} years old • {patient.gender}</p>
            <Badge 
              className="mt-2"
              style={{ 
                backgroundColor: getStatusColor(patient.status) + "20", 
                color: getStatusColor(patient.status),
                border: `1px solid ${getStatusColor(patient.status)}`
              }}
            >
              {getStatusText(patient.status)}
            </Badge>
          </div>
        </div>

        {/* Patient Info */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* Quick Info */}
          <div className="space-y-3">
            <h3 className="font-semibold text-gray-900">Quick Info</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">Date of Birth</span>
                <span>{formatDate(patient.dateOfBirth)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Blood Type</span>
                <span>{patient.bloodType}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Primary Condition</span>
                <span>{patient.condition}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Insurance</span>
                <span>{patient.insuranceProvider}</span>
              </div>
            </div>
          </div>

          <Separator />

          {/* Contact Information */}
          <div className="space-y-3">
            <h3 className="font-semibold text-gray-900">Contact Information</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Phone className="h-4 w-4 text-gray-400" />
                <span className="text-sm">{patient.contactInfo.phone}</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="h-4 w-4 text-gray-400" />
                <span className="text-sm">{patient.contactInfo.email}</span>
              </div>
              <div className="flex items-start space-x-3">
                <MapPin className="h-4 w-4 text-gray-400 mt-0.5" />
                <span className="text-sm">{patient.contactInfo.address}</span>
              </div>
            </div>
          </div>

          <Separator />

          {/* Emergency Contact */}
          <div className="space-y-3">
            <h3 className="font-semibold text-gray-900">Emergency Contact</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">Name</span>
                <span>{patient.emergencyContact.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Relationship</span>
                <span>{patient.emergencyContact.relationship}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Phone</span>
                <span>{patient.emergencyContact.phone}</span>
              </div>
            </div>
          </div>

          <Separator />

          {/* Appointments */}
          <div className="space-y-3">
            <h3 className="font-semibold text-gray-900">Appointments</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">Last Visit</span>
                <span>{formatDate(patient.lastVisit)}</span>
              </div>
              {patient.nextAppointment && (
                <div className="flex justify-between">
                  <span className="text-gray-600">Next Appointment</span>
                  <span>{formatDate(patient.nextAppointment)}</span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="p-6 border-t border-gray-200 space-y-2">
          <Button className="w-full" style={{ backgroundColor: '#4B7486' }}>
            <Edit className="mr-2 h-4 w-4" />
            Edit Patient Info
          </Button>
          <Button variant="outline" className="w-full">
            <MessageSquare className="mr-2 h-4 w-4" />
            Send Message
          </Button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="bg-white border-b border-gray-200 px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-semibold text-gray-900">Patient Profile</h1>
              <p className="text-gray-600">Comprehensive medical record for {patient.name}</p>
            </div>
          </div>
        </header>

        {/* Tabs Content */}
        <main className="flex-1 overflow-hidden">
          <Tabs defaultValue="medical-history" className="h-full flex flex-col">
            <div className="bg-white border-b border-gray-200 px-6">
              <TabsList className="grid w-full grid-cols-5 max-w-4xl">
                <TabsTrigger value="medical-history" className="flex items-center space-x-2">
                  <Heart className="h-4 w-4" />
                  <span>Medical History</span>
                </TabsTrigger>
                <TabsTrigger value="diagnosis-prescriptions" className="flex items-center space-x-2">
                  <FileText className="h-4 w-4" />
                  <span>Diagnosis & Rx</span>
                </TabsTrigger>
                <TabsTrigger value="lab-results" className="flex items-center space-x-2">
                  <TestTube className="h-4 w-4" />
                  <span>Lab Results</span>
                </TabsTrigger>
                <TabsTrigger value="glucose-monitoring" className="flex items-center space-x-2">
                  <Activity className="h-4 w-4" />
                  <span>Glucose</span>
                </TabsTrigger>
                <TabsTrigger value="ai-insights" className="flex items-center space-x-2">
                  <Brain className="h-4 w-4" />
                  <span>AI Insights</span>
                </TabsTrigger>
              </TabsList>
            </div>

            <div className="flex-1 overflow-y-auto p-6">
              <TabsContent value="medical-history" className="mt-0 h-full">
                <PatientMedicalHistory patientId={patient.id} />
              </TabsContent>
              <TabsContent value="diagnosis-prescriptions" className="mt-0 h-full">
                <PatientDiagnosisPrescriptions patientId={patient.id} />
              </TabsContent>
              <TabsContent value="lab-results" className="mt-0 h-full">
                <PatientLabResults patientId={patient.id} />
              </TabsContent>
              <TabsContent value="glucose-monitoring" className="mt-0 h-full">
                <PatientGlucoseMonitoring patientId={patient.id} />
              </TabsContent>
              <TabsContent value="ai-insights" className="mt-0 h-full">
                <PatientAIInsights patientId={patient.id} />
              </TabsContent>
            </div>
          </Tabs>
        </main>
      </div>
    </div>
  );
}