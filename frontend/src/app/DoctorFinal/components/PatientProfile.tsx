import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Separator } from "./ui/separator";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "./ui/dialog";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "./ui/alert-dialog";
import { 
  ArrowLeft,
  Phone,
  Mail,
  MapPin,
  Heart,
  Brain,
  Pill,
  Clock,
  X,
  Eye
} from "lucide-react";
import { PatientMedicalHistory } from "./PatientMedicalHistory";
import { PatientAIInsights } from "./PatientAIInsights";
import { useState } from "react";
import { toast } from "sonner";

interface Medication {
  id: string;
  name: string;
  dosage: string;
  frequency: string;
  prescribedBy: string;
  startDate: string;
  endDate?: string;
  instructions?: string;
}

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
  medications?: Medication[];
}

interface PatientProfileProps {
  patient?: PatientData;
  patientId?: string;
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
    nextAppointment: "2024-02-01",
    medications: [
      {
        id: "1",
        name: "Metformin",
        dosage: "500mg",
        frequency: "Twice daily",
        prescribedBy: "Dr. Smith",
        startDate: "2023-06-15",
        instructions: "Take with food"
      },
      {
        id: "2",
        name: "Lisinopril",
        dosage: "10mg",
        frequency: "Once daily",
        prescribedBy: "Dr. Smith",
        startDate: "2023-08-20",
        instructions: "Take in the morning"
      },
      {
        id: "3",
        name: "Atorvastatin",
        dosage: "20mg",
        frequency: "Once daily",
        prescribedBy: "Dr. Smith",
        startDate: "2023-12-10",
        instructions: "Take in the evening"
      }
    ]
  },
  onBack
}: PatientProfileProps) {
  const [medications, setMedications] = useState<Medication[]>(patient.medications || []);
  const [medicationsDialogOpen, setMedicationsDialogOpen] = useState(false);

  const handleStopMedication = (medicationId: string, medicationName: string) => {
    setMedications(prev => prev.filter(med => med.id !== medicationId));
    toast.success(`${medicationName} has been discontinued`);
  };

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
    <div className="h-full overflow-y-auto bg-gray-50">
      <div className="max-w-7xl mx-auto">
        {/* Header with Back Button */}
        <div className="bg-white border-b border-gray-200 px-6 sm:px-8 lg:px-12 py-6">
          <Button
            variant="ghost"
            size="sm"
            onClick={onBack}
            className="hover:bg-gray-100 -ml-2"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Patients
          </Button>
        </div>

        {/* Patient Profile Content */}
        <div className="px-6 sm:px-8 lg:px-12 py-8 space-y-8">
          {/* Patient Header Card */}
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
                      {patient.name.split(' ').map(n => n[0]).join('')}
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
                
                {/* Patient Info Section */}
                <div className="flex-1 text-center lg:text-left">
                  <div className="mb-6">
                    <h1 className="text-4xl font-bold text-gray-900 mb-2">{patient.name}</h1>
                    <p className="text-xl text-gray-600">{patient.age} years old • {patient.gender}</p>
                  </div>
                  
                  {/* Key Info Grid */}
                  <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
                    <div className="text-center lg:text-left">
                      <p className="text-sm text-gray-500 mb-1">Blood Type</p>
                      <p className="font-semibold text-gray-900">{patient.bloodType}</p>
                    </div>
                    <div className="text-center lg:text-left">
                      <p className="text-sm text-gray-500 mb-1">Primary Condition</p>
                      <p className="font-semibold text-gray-900">{patient.condition}</p>
                    </div>
                    <div className="text-center lg:text-left">
                      <p className="text-sm text-gray-500 mb-1">Last Visit</p>
                      <p className="font-semibold text-gray-900">{formatDate(patient.lastVisit)}</p>
                    </div>
                    <div className="text-center lg:text-left">
                      <p className="text-sm text-gray-500 mb-1">Insurance Provider</p>
                      <p className="font-semibold text-gray-900 truncate">{patient.insuranceProvider}</p>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Main Content Grid */}
          <div className="grid grid-cols-1 xl:grid-cols-4 gap-8">
            {/* Sidebar - Patient Information Cards */}
            <div className="xl:col-span-1 space-y-6">
              {/* Contact Information */}
              <Card className="bg-white shadow-sm border border-gray-200">
                <CardHeader className="pb-4">
                  <CardTitle className="flex items-center gap-2">
                    <Phone className="h-5 w-5 text-blue-600" />
                    Contact Information
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-start gap-3">
                    <Phone className="h-4 w-4 text-gray-400 mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="text-sm text-gray-500">Phone</p>
                      <p className="font-medium text-gray-900">{patient.contactInfo.phone}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Mail className="h-4 w-4 text-gray-400 mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="text-sm text-gray-500">Email</p>
                      <p className="font-medium text-gray-900 break-all">{patient.contactInfo.email}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <MapPin className="h-4 w-4 text-gray-400 mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="text-sm text-gray-500">Address</p>
                      <p className="font-medium text-gray-900">{patient.contactInfo.address}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Emergency Contact */}
              <Card className="bg-white shadow-sm border border-gray-200">
                <CardHeader className="pb-4">
                  <CardTitle className="flex items-center gap-2">
                    <Phone className="h-5 w-5 text-red-600" />
                    Emergency Contact
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-500">Name</span>
                    <span className="font-medium text-gray-900">{patient.emergencyContact.name}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-500">Relationship</span>
                    <span className="font-medium text-gray-900">{patient.emergencyContact.relationship}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-500">Phone</span>
                    <span className="font-medium text-gray-900">{patient.emergencyContact.phone}</span>
                  </div>
                </CardContent>
              </Card>

              {/* Current Medications */}
              <Card className="bg-white shadow-sm border border-gray-200">
                <CardHeader className="pb-4">
                  <CardTitle className="flex items-center gap-2">
                    <Pill className="h-5 w-5" style={{ color: '#A4C086' }} />
                    Current Medications
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {medications && medications.length > 0 ? (
                    <>
                      {medications.slice(0, 3).map((medication, index) => (
                        <div key={medication.id} className="space-y-2">
                          <div className="flex items-start gap-3">
                            <div className="flex-shrink-0 mt-1">
                              <div 
                                className="w-2 h-2 rounded-full"
                                style={{ backgroundColor: '#A4C086' }}
                              />
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="flex items-start justify-between">
                                <div className="flex-1">
                                  <p className="font-medium text-gray-900 text-sm truncate">
                                    {medication.name}
                                  </p>
                                  <p className="text-xs text-gray-600">
                                    {medication.dosage} • {medication.frequency}
                                  </p>
                                  {medication.instructions && (
                                    <p className="text-xs text-gray-500 mt-1">
                                      {medication.instructions}
                                    </p>
                                  )}
                                </div>
                                <AlertDialog>
                                  <AlertDialogTrigger asChild>
                                    <Button
                                      variant="ghost"
                                      size="sm"
                                      className="h-6 w-6 p-0 hover:bg-red-50 ml-2 flex-shrink-0"
                                    >
                                      <X className="h-3 w-3 text-red-500" />
                                    </Button>
                                  </AlertDialogTrigger>
                                  <AlertDialogContent>
                                    <AlertDialogHeader>
                                      <AlertDialogTitle>Stop Medication</AlertDialogTitle>
                                      <AlertDialogDescription>
                                        Are you sure you want to discontinue <strong>{medication.name}</strong>? 
                                        This action will mark the medication as stopped in the patient&apos;s record.
                                      </AlertDialogDescription>
                                    </AlertDialogHeader>
                                    <AlertDialogFooter>
                                      <AlertDialogCancel>Cancel</AlertDialogCancel>
                                      <AlertDialogAction
                                        onClick={() => handleStopMedication(medication.id, medication.name)}
                                        className="bg-red-600 hover:bg-red-700"
                                      >
                                        Stop Medication
                                      </AlertDialogAction>
                                    </AlertDialogFooter>
                                  </AlertDialogContent>
                                </AlertDialog>
                              </div>
                              <div className="flex items-center gap-1 mt-1">
                                <Clock className="h-3 w-3 text-gray-400" />
                                <span className="text-xs text-gray-500">
                                  Since {formatDate(medication.startDate)}
                                </span>
                              </div>
                            </div>
                          </div>
                          {index < Math.min(medications.length, 3) - 1 && (
                            <Separator className="my-3" />
                          )}
                        </div>
                      ))}
                      <div className="pt-2">
                        <Dialog open={medicationsDialogOpen} onOpenChange={setMedicationsDialogOpen}>
                          <DialogTrigger asChild>
                            <Button 
                              variant="outline" 
                              size="sm" 
                              className="w-full text-xs bg-[#F3C788] hover:bg-[#F3C788]/80 text-black border-[#F3C788]"
                            >
                              <Eye className="h-3 w-3 mr-1" />
                              View All Medications
                            </Button>
                          </DialogTrigger>
                          <DialogContent className="max-w-2xl max-h-[80vh] overflow-hidden">
                            <DialogHeader>
                              <DialogTitle className="flex items-center gap-2">
                                <Pill className="h-5 w-5" style={{ color: '#A4C086' }} />
                                All Medications - {patient.name}
                              </DialogTitle>
                              <DialogDescription>
                                Complete medication history and current prescriptions
                              </DialogDescription>
                            </DialogHeader>
                            <div className="mt-4 space-y-4 overflow-y-auto max-h-96">
                              {medications.map((medication, index) => (
                                <Card key={medication.id} className="p-4">
                                  <div className="flex items-start justify-between">
                                    <div className="flex-1">
                                      <div className="flex items-center gap-2 mb-2">
                                        <h4 className="font-semibold text-gray-900">{medication.name}</h4>
                                        <Badge 
                                          variant="outline" 
                                          style={{ 
                                            backgroundColor: '#A4C086' + '20',
                                            color: '#A4C086',
                                            borderColor: '#A4C086'
                                          }}
                                        >
                                          Active
                                        </Badge>
                                      </div>
                                      <div className="grid grid-cols-2 gap-4 text-sm">
                                        <div>
                                          <span className="text-gray-500">Dosage:</span>
                                          <span className="ml-2 font-medium">{medication.dosage}</span>
                                        </div>
                                        <div>
                                          <span className="text-gray-500">Frequency:</span>
                                          <span className="ml-2 font-medium">{medication.frequency}</span>
                                        </div>
                                        <div>
                                          <span className="text-gray-500">Prescribed by:</span>
                                          <span className="ml-2 font-medium">{medication.prescribedBy}</span>
                                        </div>
                                        <div>
                                          <span className="text-gray-500">Start Date:</span>
                                          <span className="ml-2 font-medium">{formatDate(medication.startDate)}</span>
                                        </div>
                                      </div>
                                      {medication.instructions && (
                                        <div className="mt-2 text-sm">
                                          <span className="text-gray-500">Instructions:</span>
                                          <span className="ml-2 text-gray-700">{medication.instructions}</span>
                                        </div>
                                      )}
                                    </div>
                                    <AlertDialog>
                                      <AlertDialogTrigger asChild>
                                        <Button
                                          variant="outline"
                                          size="sm"
                                          className="ml-4 border-red-200 text-red-600 hover:bg-red-50"
                                        >
                                          <X className="h-4 w-4 mr-1" />
                                          Stop
                                        </Button>
                                      </AlertDialogTrigger>
                                      <AlertDialogContent>
                                        <AlertDialogHeader>
                                          <AlertDialogTitle>Stop Medication</AlertDialogTitle>
                                          <AlertDialogDescription>
                                            Are you sure you want to discontinue <strong>{medication.name}</strong>? 
                                            This action will mark the medication as stopped in the patient&apos;s record.
                                          </AlertDialogDescription>
                                        </AlertDialogHeader>
                                        <AlertDialogFooter>
                                          <AlertDialogCancel>Cancel</AlertDialogCancel>
                                          <AlertDialogAction
                                            onClick={() => handleStopMedication(medication.id, medication.name)}
                                            className="bg-red-600 hover:bg-red-700"
                                          >
                                            Stop Medication
                                          </AlertDialogAction>
                                        </AlertDialogFooter>
                                      </AlertDialogContent>
                                    </AlertDialog>
                                  </div>
                                </Card>
                              ))}
                              {medications.length === 0 && (
                                <div className="text-center py-8">
                                  <Pill className="h-12 w-12 text-gray-300 mx-auto mb-4" />
                                  <p className="text-gray-500">No current medications</p>
                                </div>
                              )}
                            </div>
                          </DialogContent>
                        </Dialog>
                      </div>
                    </>
                  ) : (
                    <div className="text-center py-4">
                      <Pill className="h-8 w-8 text-gray-300 mx-auto mb-2" />
                      <p className="text-sm text-gray-500">No current medications</p>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>

            {/* Main Content - Medical Records */}
            <div className="xl:col-span-3">
              <Card className="bg-white shadow-sm border border-gray-200">
                <Tabs defaultValue="medical-history" className="w-full">
                  {/* Tab Navigation */}
                  <div className="border-b border-gray-200 px-8 py-6">
                    <TabsList className="grid w-full grid-cols-2 max-w-md h-12">
                      <TabsTrigger value="medical-history" className="flex items-center gap-2 px-6">
                        <Heart className="h-4 w-4" />
                        <span>Medical History</span>
                      </TabsTrigger>
                      <TabsTrigger value="ai-insights" className="flex items-center gap-2 px-6">
                        <Brain className="h-4 w-4" />
                        <span>AI Insights</span>
                      </TabsTrigger>
                    </TabsList>
                  </div>

                  {/* Tab Content */}
                  <div className="p-8">
                    <TabsContent value="medical-history" className="mt-0">
                      <PatientMedicalHistory patientId={patient.id} />
                    </TabsContent>
                    <TabsContent value="ai-insights" className="mt-0">
                      <PatientAIInsights patientId={patient.id} />
                    </TabsContent>
                  </div>
                </Tabs>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}