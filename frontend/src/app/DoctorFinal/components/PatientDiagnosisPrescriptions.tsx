import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Separator } from "./ui/separator";
import { 
  FileText,
  Pill,
  Plus,
  Clock,
  AlertCircle,
  CheckCircle,
  Calendar,
  User
} from "lucide-react";

interface Diagnosis {
  id: string;
  condition: string;
  diagnosisDate: string;
  doctor: string;
  status: "active" | "resolved" | "chronic";
  icd10Code: string;
  description: string;
  severity: "mild" | "moderate" | "severe";
}

interface Prescription {
  id: string;
  medication: string;
  dosage: string;
  frequency: string;
  prescribedDate: string;
  prescribedBy: string;
  status: "active" | "completed" | "discontinued";
  instructions: string;
  refillsRemaining: number;
  sideEffects?: string[];
}

interface PatientDiagnosisPrescriptionsProps {
  patientId: string;
}

export function PatientDiagnosisPrescriptions({ patientId }: PatientDiagnosisPrescriptionsProps) {
  const diagnoses: Diagnosis[] = [
    {
      id: "1",
      condition: "Type 2 Diabetes Mellitus",
      diagnosisDate: "2023-12-10",
      doctor: "Dr. Michael Chen",
      status: "chronic",
      icd10Code: "E11.9",
      description: "Non-insulin-dependent diabetes mellitus without complications. Patient requires ongoing management with medication and lifestyle modifications.",
      severity: "moderate"
    },
    {
      id: "2",
      condition: "Essential Hypertension",
      diagnosisDate: "2023-11-15",
      doctor: "Dr. Sarah Johnson",
      status: "active",
      icd10Code: "I10",
      description: "Primary hypertension requiring antihypertensive therapy and regular monitoring.",
      severity: "mild"
    },
    {
      id: "3",
      condition: "Anxiety Disorder",
      diagnosisDate: "2023-08-22",
      doctor: "Dr. Lisa Anderson",
      status: "active",
      icd10Code: "F41.9",
      description: "Generalized anxiety disorder following emergency room visit. Managed with therapy and as-needed medication.",
      severity: "mild"
    }
  ];

  const prescriptions: Prescription[] = [
    {
      id: "1",
      medication: "Metformin",
      dosage: "500mg",
      frequency: "Twice daily",
      prescribedDate: "2023-12-10",
      prescribedBy: "Dr. Michael Chen",
      status: "active",
      instructions: "Take with meals to reduce gastrointestinal side effects. Monitor blood glucose levels regularly.",
      refillsRemaining: 3,
      sideEffects: ["Nausea", "Diarrhea", "Metallic taste"]
    },
    {
      id: "2",
      medication: "Lisinopril",
      dosage: "10mg",
      frequency: "Once daily",
      prescribedDate: "2023-11-15",
      prescribedBy: "Dr. Sarah Johnson",
      status: "active",
      instructions: "Take at the same time each day. Monitor blood pressure weekly.",
      refillsRemaining: 5,
      sideEffects: ["Dry cough", "Dizziness"]
    },
    {
      id: "3",
      medication: "Lorazepam",
      dosage: "0.5mg",
      frequency: "As needed",
      prescribedDate: "2023-08-22",
      prescribedBy: "Dr. Lisa Anderson",
      status: "active",
      instructions: "Take only when experiencing severe anxiety symptoms. Do not exceed 2 tablets per day.",
      refillsRemaining: 2,
      sideEffects: ["Drowsiness", "Dizziness", "Memory problems"]
    },
    {
      id: "4",
      medication: "Simvastatin",
      dosage: "20mg",
      frequency: "Once daily at bedtime",
      prescribedDate: "2023-10-05",
      prescribedBy: "Dr. Sarah Johnson",
      status: "discontinued",
      instructions: "Discontinued due to muscle pain side effects.",
      refillsRemaining: 0,
      sideEffects: ["Muscle pain", "Weakness"]
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
      case "chronic":
        return "#A4C086";
      case "resolved":
      case "completed":
        return "#4B7486";
      case "discontinued":
        return "#dc3545";
      default:
        return "#A4C086";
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

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "active":
      case "chronic":
        return <CheckCircle className="h-4 w-4" />;
      case "resolved":
      case "completed":
        return <CheckCircle className="h-4 w-4" />;
      case "discontinued":
        return <AlertCircle className="h-4 w-4" />;
      default:
        return <CheckCircle className="h-4 w-4" />;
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
      {/* Current Diagnoses */}
      <Card className="border-0 shadow-sm">
        <CardHeader className="pb-4">
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center space-x-2">
              <FileText className="h-5 w-5" style={{ color: '#4B7486' }} />
              <span>Current Diagnoses</span>
            </CardTitle>
            <Button size="sm" style={{ backgroundColor: '#4B7486' }}>
              <Plus className="mr-2 h-4 w-4" />
              Add Diagnosis
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {diagnoses.map((diagnosis) => (
              <div key={diagnosis.id} className="p-4 rounded-lg border" style={{ backgroundColor: '#F9F9F9' }}>
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-2">
                      <h4 className="font-semibold text-gray-900">{diagnosis.condition}</h4>
                      <Badge 
                        variant="outline"
                        className="text-xs"
                        style={{ 
                          backgroundColor: getSeverityColor(diagnosis.severity) + "20",
                          color: getSeverityColor(diagnosis.severity),
                          borderColor: getSeverityColor(diagnosis.severity)
                        }}
                      >
                        {diagnosis.severity}
                      </Badge>
                    </div>
                    <div className="flex items-center space-x-4 text-sm text-gray-600 mb-2">
                      <div className="flex items-center space-x-1">
                        <Calendar className="h-3 w-3" />
                        <span>{formatDate(diagnosis.diagnosisDate)}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <User className="h-3 w-3" />
                        <span>{diagnosis.doctor}</span>
                      </div>
                      <span>ICD-10: {diagnosis.icd10Code}</span>
                    </div>
                    <p className="text-sm text-gray-700">{diagnosis.description}</p>
                  </div>
                  <Badge 
                    variant="outline"
                    className="flex items-center space-x-1"
                    style={{ 
                      backgroundColor: getStatusColor(diagnosis.status) + "20",
                      color: getStatusColor(diagnosis.status),
                      borderColor: getStatusColor(diagnosis.status)
                    }}
                  >
                    {getStatusIcon(diagnosis.status)}
                    <span>{diagnosis.status.charAt(0).toUpperCase() + diagnosis.status.slice(1)}</span>
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Current Prescriptions */}
      <Card className="border-0 shadow-sm">
        <CardHeader className="pb-4">
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center space-x-2">
              <Pill className="h-5 w-5" style={{ color: '#A4C086' }} />
              <span>Current Prescriptions</span>
            </CardTitle>
            <Button size="sm" style={{ backgroundColor: '#A4C086' }}>
              <Plus className="mr-2 h-4 w-4" />
              Add Prescription
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {prescriptions.map((prescription) => (
              <div key={prescription.id} className="p-4 rounded-lg border">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <h4 className="font-semibold text-gray-900">{prescription.medication}</h4>
                    <p className="text-sm text-gray-600">{prescription.dosage} • {prescription.frequency}</p>
                  </div>
                  <Badge 
                    variant="outline"
                    className="flex items-center space-x-1 text-xs"
                    style={{ 
                      backgroundColor: getStatusColor(prescription.status) + "20",
                      color: getStatusColor(prescription.status),
                      borderColor: getStatusColor(prescription.status)
                    }}
                  >
                    {getStatusIcon(prescription.status)}
                    <span>{prescription.status}</span>
                  </Badge>
                </div>

                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Prescribed by:</span>
                    <span>{prescription.prescribedBy}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Date:</span>
                    <span>{formatDate(prescription.prescribedDate)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Refills remaining:</span>
                    <span>{prescription.refillsRemaining}</span>
                  </div>
                </div>

                <Separator className="my-3" />

                <div className="space-y-2">
                  <h5 className="font-medium text-gray-900">Instructions</h5>
                  <p className="text-sm text-gray-700">{prescription.instructions}</p>
                  
                  {prescription.sideEffects && prescription.sideEffects.length > 0 && (
                    <div className="mt-3">
                      <h5 className="font-medium text-gray-900 flex items-center space-x-1">
                        <AlertCircle className="h-3 w-3" />
                        <span>Potential Side Effects</span>
                      </h5>
                      <div className="flex flex-wrap gap-1 mt-1">
                        {prescription.sideEffects.map((effect, index) => (
                          <Badge key={index} variant="secondary" className="text-xs">
                            {effect}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {prescription.status === "active" && (
                  <div className="flex space-x-2 mt-4">
                    <Button size="sm" variant="outline" className="flex-1">
                      Request Refill
                    </Button>
                    <Button size="sm" variant="outline" className="flex-1">
                      Modify
                    </Button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}