import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Separator } from "./ui/separator";
import { 
  FileText, 
  Pill, 
  TestTube, 
  AlertTriangle, 
  Shield, 
  Users, 
  CreditCard,
  Calendar,
  MapPin,
  Clock,
  Download,
  Eye,
  Activity,
  Heart,
  Brain,
  Syringe,
  RefreshCw,
  CheckCircle,
  Plus
} from "lucide-react";

const medicalHistory = [
  {
    id: 1,
    condition: "Hypertension",
    diagnosis_date: "December 10, 2023",
    status: "Active",
    severity: "Moderate",
    treating_physician: "Dr. Sarah Johnson",
    notes: "Patient responds well to ACE inhibitor therapy. Regular monitoring required.",
    type: "chronic"
  },
  {
    id: 2,
    condition: "Appendectomy",
    diagnosis_date: "March 15, 2018",
    status: "Resolved",
    severity: "N/A",
    treating_physician: "Dr. Michael Chen",
    notes: "Successful laparoscopic appendectomy. No complications.",
    type: "surgery"
  },
  {
    id: 3,
    condition: "Type 2 Diabetes",
    diagnosis_date: "August 22, 2022",
    status: "Active",
    severity: "Mild",
    treating_physician: "Dr. Emily Rodriguez",
    notes: "Well controlled with metformin. Regular A1C monitoring.",
    type: "chronic"
  }
];

const prescriptions = [
  {
    id: 1,
    medication: "Lisinopril",
    dosage: "10mg",
    frequency: "Once daily",
    prescribed_date: "December 10, 2023",
    prescribed_by: "Dr. Sarah Johnson",
    status: "Active",
    refills_remaining: 3,
    instructions: "Take with or without food. Monitor blood pressure regularly."
  },
  {
    id: 2,
    medication: "Metformin",
    dosage: "500mg",
    frequency: "Twice daily",
    prescribed_date: "August 22, 2022",
    prescribed_by: "Dr. Emily Rodriguez",
    status: "Active",
    refills_remaining: 2,
    instructions: "Take with meals to reduce stomach upset."
  },
  {
    id: 3,
    medication: "Ibuprofen",
    dosage: "400mg",
    frequency: "As needed",
    prescribed_date: "January 5, 2024",
    prescribed_by: "Dr. Michael Chen",
    status: "Completed",
    refills_remaining: 0,
    instructions: "For pain relief. Do not exceed 1200mg in 24 hours."
  }
];

const labResults = [
  {
    id: 1,
    test_name: "Complete Blood Count (CBC)",
    date: "January 15, 2024",
    ordered_by: "Dr. Sarah Johnson",
    status: "Completed",
    results: [
      { parameter: "White Blood Cells", value: "7.2", unit: "K/uL", reference: "4.5-11.0", status: "normal" },
      { parameter: "Red Blood Cells", value: "4.8", unit: "M/uL", reference: "4.5-5.9", status: "normal" },
      { parameter: "Hemoglobin", value: "14.2", unit: "g/dL", reference: "14.0-18.0", status: "normal" },
      { parameter: "Platelets", value: "285", unit: "K/uL", reference: "150-450", status: "normal" }
    ]
  },
  {
    id: 2,
    test_name: "Lipid Panel",
    date: "January 15, 2024",
    ordered_by: "Dr. Sarah Johnson",
    status: "Completed",
    results: [
      { parameter: "Total Cholesterol", value: "195", unit: "mg/dL", reference: "<200", status: "normal" },
      { parameter: "LDL Cholesterol", value: "115", unit: "mg/dL", reference: "<100", status: "high" },
      { parameter: "HDL Cholesterol", value: "52", unit: "mg/dL", reference: ">40", status: "normal" },
      { parameter: "Triglycerides", value: "140", unit: "mg/dL", reference: "<150", status: "normal" }
    ]
  },
  {
    id: 3,
    test_name: "Hemoglobin A1C",
    date: "December 20, 2023",
    ordered_by: "Dr. Emily Rodriguez",
    status: "Completed",
    results: [
      { parameter: "A1C", value: "6.8", unit: "%", reference: "<7.0", status: "normal" }
    ]
  }
];

const allergies = [
  {
    id: 1,
    allergen: "Penicillin",
    reaction: "Skin rash, hives",
    severity: "Moderate",
    onset_date: "March 10, 2015",
    notes: "Developed rash within 2 hours of administration"
  },
  {
    id: 2,
    allergen: "Shellfish",
    reaction: "Gastrointestinal upset, nausea",
    severity: "Mild",
    onset_date: "July 15, 2010",
    notes: "Symptoms appear within 30 minutes of consumption"
  }
];

const immunizations = [
  {
    id: 1,
    vaccine: "COVID-19 (Pfizer)",
    date: "September 15, 2023",
    provider: "CVS Pharmacy",
    lot_number: "ABC123",
    next_due: "September 15, 2024"
  },
  {
    id: 2,
    vaccine: "Influenza (Flu Shot)",
    date: "October 1, 2023",
    provider: "Family Health Clinic",
    lot_number: "FLU456",
    next_due: "October 1, 2024"
  },
  {
    id: 3,
    vaccine: "Tetanus/Diphtheria",
    date: "May 20, 2021",
    provider: "Primary Care Center",
    lot_number: "TD789",
    next_due: "May 20, 2031"
  }
];

const familyHistory = [
  {
    id: 1,
    relative: "Mother",
    condition: "Type 2 Diabetes",
    age_of_onset: "55 years",
    current_status: "Managed with medication"
  },
  {
    id: 2,
    relative: "Father", 
    condition: "Hypertension",
    age_of_onset: "50 years",
    current_status: "Controlled with ACE inhibitors"
  },
  {
    id: 3,
    relative: "Maternal Grandmother",
    condition: "Heart Disease",
    age_of_onset: "70 years",
    current_status: "Deceased at age 78"
  }
];

const insuranceInfo = {
  primary_insurance: {
    provider: "Blue Cross Blue Shield",
    policy_number: "BC123456789",
    group_number: "GRP001",
    effective_date: "January 1, 2024",
    status: "Active"
  },
  documents: [
    {
      id: 1,
      name: "Insurance Card (Front & Back)",
      type: "Insurance",
      date: "January 1, 2024",
      size: "245 KB"
    },
    {
      id: 2,
      name: "Lab Results - CBC & Lipid Panel",
      type: "Lab Results",
      date: "January 15, 2024",
      size: "1.2 MB"
    },
    {
      id: 3,
      name: "Prescription History",
      type: "Prescription",
      date: "January 10, 2024",
      size: "892 KB"
    }
  ]
};

export default function EHRPage() {
  const [activeTab, setActiveTab] = useState("history");
  const [refillRequests, setRefillRequests] = useState<Set<number>>(new Set());

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case 'active': return 'bg-primary/10 text-primary border-primary/20';
      case 'completed': return 'bg-green-100 text-green-800 border-green-200';
      case 'resolved': return 'bg-gray-100 text-gray-800 border-gray-200';
      case 'high': return 'bg-red-100 text-red-800 border-red-200';
      case 'normal': return 'bg-green-100 text-green-800 border-green-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity.toLowerCase()) {
      case 'mild': return 'bg-accent/20 text-accent-foreground border-accent/30';
      case 'moderate': return 'bg-orange-100 text-orange-800 border-orange-200';
      case 'severe': return 'bg-red-100 text-red-800 border-red-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const handleRefillRequest = (prescriptionId: number) => {
    setRefillRequests(prev => new Set([...prev, prescriptionId]));
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div className="space-y-2">
        <h1>Medical Records</h1>
        <p className="text-muted-foreground">
          Comprehensive view of your medical history, prescriptions, and health information
        </p>
      </div>

      {/* Tabs Navigation */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="grid w-full grid-cols-7 h-auto p-1">
          <TabsTrigger value="history" className="flex items-center gap-2 py-3">
            <FileText className="h-4 w-4" />
            <span className="hidden sm:inline">Medical History</span>
          </TabsTrigger>
          <TabsTrigger value="prescriptions" className="flex items-center gap-2 py-3">
            <Pill className="h-4 w-4" />
            <span className="hidden sm:inline">Prescriptions</span>
          </TabsTrigger>
          <TabsTrigger value="labs" className="flex items-center gap-2 py-3">
            <TestTube className="h-4 w-4" />
            <span className="hidden sm:inline">Lab Results</span>
          </TabsTrigger>
          <TabsTrigger value="allergies" className="flex items-center gap-2 py-3">
            <AlertTriangle className="h-4 w-4" />
            <span className="hidden sm:inline">Allergies</span>
          </TabsTrigger>
          <TabsTrigger value="immunizations" className="flex items-center gap-2 py-3">
            <Shield className="h-4 w-4" />
            <span className="hidden sm:inline">Vaccines</span>
          </TabsTrigger>
          <TabsTrigger value="family" className="flex items-center gap-2 py-3">
            <Users className="h-4 w-4" />
            <span className="hidden sm:inline">Family History</span>
          </TabsTrigger>
          <TabsTrigger value="insurance" className="flex items-center gap-2 py-3">
            <CreditCard className="h-4 w-4" />
            <span className="hidden sm:inline">Insurance</span>
          </TabsTrigger>
        </TabsList>

        {/* Medical History Tab */}
        <TabsContent value="history" className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h2>Medical Timeline</h2>
              <p className="text-muted-foreground">Chronological view of your medical events and records</p>
            </div>
            <Button className="gap-2">
              <Plus className="h-4 w-4" />
              Add Event
            </Button>
          </div>

          <div className="space-y-6">
            {/* Timeline Event 1 */}
            <Card className="relative">
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="flex items-center justify-center w-10 h-10 rounded-full bg-primary/10 shrink-0">
                    <Activity className="h-5 w-5 text-primary" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h3 className="text-lg font-medium">Routine Diabetes Check-up</h3>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground mt-1">
                          <span>January 15, 2024</span>
                          <span>•</span>
                          <span>Dr. Sarah Johnson</span>
                          <span>•</span>
                          <span>Cardiology Clinic</span>
                        </div>
                        <div className="text-sm text-muted-foreground">
                          RAK Medical Hospital • Patient-Centralized Record
                        </div>
                      </div>
                      <Badge className="bg-primary/10 text-primary border-primary/20">
                        Visit
                      </Badge>
                    </div>
                    <p className="text-muted-foreground text-sm mb-4">
                      Regular monitoring of blood glucose levels and medication review. Patient showing good compliance with treatment plan.
                    </p>
                    <Button variant="outline" size="sm" className="gap-2">
                      <Eye className="h-4 w-4" />
                      View Details
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Timeline Event 2 */}
            <Card className="relative">
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="flex items-center justify-center w-10 h-10 rounded-full bg-red-100 shrink-0">
                    <Heart className="h-5 w-5 text-red-600" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h3 className="text-lg font-medium">Type 2 Diabetes Diagnosis</h3>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground mt-1">
                          <span>December 10, 2023</span>
                          <span>•</span>
                          <span>Dr. Michael Chen</span>
                          <span>•</span>
                          <span>Internal Medicine</span>
                        </div>
                        <div className="text-sm text-muted-foreground">
                          Central Medical Center • Patient-Centralized Record
                        </div>
                      </div>
                      <Badge className="bg-orange-100 text-orange-800 border-orange-200">
                        Diagnosis
                      </Badge>
                    </div>
                    <p className="text-muted-foreground text-sm mb-4">
                      Initial diagnosis following elevated HbA1c levels. Started on Metformin and dietary counseling.
                    </p>
                    <Button variant="outline" size="sm" className="gap-2">
                      <Eye className="h-4 w-4" />
                      View Details
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Timeline Event 3 */}
            <Card className="relative">
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="flex items-center justify-center w-10 h-10 rounded-full bg-blue-100 shrink-0">
                    <CheckCircle className="h-5 w-5 text-blue-600" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h3 className="text-lg font-medium">Annual Physical Examination</h3>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground mt-1">
                          <span>November 5, 2023</span>
                          <span>•</span>
                          <span>Dr. Sarah Johnson</span>
                          <span>•</span>
                          <span>Primary Care</span>
                        </div>
                        <div className="text-sm text-muted-foreground">
                          Community Health Clinic • Patient-Centralized Record
                        </div>
                      </div>
                      <Badge className="bg-primary/10 text-primary border-primary/20">
                        Visit
                      </Badge>
                    </div>
                    <p className="text-muted-foreground text-sm mb-4">
                      Comprehensive physical exam revealing elevated blood sugar levels. Referred for glucose tolerance test.
                    </p>
                    <Button variant="outline" size="sm" className="gap-2">
                      <Eye className="h-4 w-4" />
                      View Details
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Timeline Event 4 */}
            <Card className="relative">
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="flex items-center justify-center w-10 h-10 rounded-full bg-red-100 shrink-0">
                    <AlertTriangle className="h-5 w-5 text-red-600" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h3 className="text-lg font-medium">Emergency Room Visit</h3>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground mt-1">
                          <span>August 22, 2023</span>
                          <span>•</span>
                          <span>Dr. Emergency Staff</span>
                          <span>•</span>
                          <span>Emergency Department</span>
                        </div>
                        <div className="text-sm text-muted-foreground">
                          City General Hospital • Patient-Centralized Record
                        </div>
                      </div>
                      <Badge className="bg-red-100 text-red-800 border-red-200">
                        Emergency
                      </Badge>
                    </div>
                    <p className="text-muted-foreground text-sm mb-4">
                      Patient presented with chest pain and shortness of breath. ECG normal, diagnosed with anxiety attack.
                    </p>
                    <Button variant="outline" size="sm" className="gap-2">
                      <Eye className="h-4 w-4" />
                      View Details
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Prescriptions Tab */}
        <TabsContent value="prescriptions" className="space-y-6">
          <div>
            <h2>Prescriptions</h2>
            <p className="text-muted-foreground">Current and past medications</p>
          </div>

          <div className="grid gap-4">
            {prescriptions.map((prescription) => (
              <Card key={prescription.id}>
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-start gap-4">
                      <div className="flex items-center justify-center w-12 h-12 rounded-full bg-accent/20">
                        <Pill className="h-6 w-6 text-accent-foreground" />
                      </div>
                      <div>
                        <h3>{prescription.medication}</h3>
                        <p className="text-muted-foreground">
                          {prescription.dosage} • {prescription.frequency}
                        </p>
                        <p className="text-sm text-muted-foreground mt-1">
                          Prescribed by {prescription.prescribed_by} on {prescription.prescribed_date}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge className={getStatusColor(prescription.status)}>
                        {prescription.status}
                      </Badge>
                      {prescription.status === 'Active' && (
                        <Badge variant="outline">
                          {prescription.refills_remaining} refills left
                        </Badge>
                      )}
                      {refillRequests.has(prescription.id) && (
                        <Badge className="bg-accent/20 text-accent-foreground border-accent/30">
                          Refill Requested
                        </Badge>
                      )}
                    </div>
                  </div>
                  <div className="bg-muted p-3 rounded-lg">
                    <p className="text-sm"><strong>Instructions:</strong> {prescription.instructions}</p>
                  </div>
                  
                  {/* Refill Actions */}
                  {prescription.status === 'Active' && (
                    <div className="flex items-center justify-between pt-3 border-t border-border mt-3">
                      <div className="text-sm text-muted-foreground">
                        Need a refill? Request from your pharmacy or doctor.
                      </div>
                      <div className="flex gap-2">
                        {refillRequests.has(prescription.id) ? (
                          <Button size="sm" variant="outline" disabled className="text-green-600 border-green-200 hover:bg-green-50">
                            <CheckCircle className="h-4 w-4 mr-2" />
                            Refill Requested
                          </Button>
                        ) : (
                          <Button 
                            size="sm" 
                            variant="outline"
                            onClick={() => handleRefillRequest(prescription.id)}
                            className="hover:bg-primary/5 hover:border-primary/30 hover:text-primary"
                          >
                            <RefreshCw className="h-4 w-4 mr-2" />
                            Request Refill
                          </Button>
                        )}
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Lab Results Tab */}
        <TabsContent value="labs" className="space-y-6">
          <div>
            <h2>Lab Results</h2>
            <p className="text-muted-foreground">Blood work, tests, and imaging results</p>
          </div>

          <div className="grid gap-6">
            {labResults.map((lab) => (
              <Card key={lab.id}>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <TestTube className="h-6 w-6 text-primary" />
                      <div>
                        <CardTitle>{lab.test_name}</CardTitle>
                        <p className="text-muted-foreground">
                          {lab.date} • Ordered by {lab.ordered_by}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge className={getStatusColor(lab.status)}>
                        {lab.status}
                      </Badge>
                      <Button variant="outline" size="sm">
                        <Download className="h-4 w-4 mr-2" />
                        Download
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {lab.results.map((result, index) => (
                      <div key={index} className="flex items-center justify-between p-3 bg-muted rounded-lg">
                        <div className="flex-1">
                          <p className="font-medium">{result.parameter}</p>
                          <p className="text-sm text-muted-foreground">Reference: {result.reference}</p>
                        </div>
                        <div className="flex items-center gap-3">
                          <div className="text-right">
                            <p className="font-medium">{result.value} {result.unit}</p>
                          </div>
                          <Badge className={getStatusColor(result.status)}>
                            {result.status}
                          </Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Allergies Tab */}
        <TabsContent value="allergies" className="space-y-6">
          <div>
            <h2>Allergies & Reactions</h2>
            <p className="text-muted-foreground">Known allergies and adverse reactions</p>
          </div>

          <div className="grid gap-4">
            {allergies.map((allergy) => (
              <Card key={allergy.id} className="border-red-200 bg-red-50/50">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-start gap-4">
                      <div className="flex items-center justify-center w-12 h-12 rounded-full bg-red-100">
                        <AlertTriangle className="h-6 w-6 text-red-600" />
                      </div>
                      <div>
                        <h3>{allergy.allergen}</h3>
                        <p className="text-muted-foreground">
                          Reaction: {allergy.reaction}
                        </p>
                        <p className="text-sm text-muted-foreground mt-1">
                          First identified: {allergy.onset_date}
                        </p>
                      </div>
                    </div>
                    <Badge className={getSeverityColor(allergy.severity)}>
                      {allergy.severity}
                    </Badge>
                  </div>
                  <div className="bg-white p-3 rounded-lg border border-red-200">
                    <p className="text-sm">{allergy.notes}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Immunizations Tab */}
        <TabsContent value="immunizations" className="space-y-6">
          <div>
            <h2>Immunizations</h2>
            <p className="text-muted-foreground">Vaccination records and schedules</p>
          </div>

          <div className="grid gap-4">
            {immunizations.map((vaccine) => (
              <Card key={vaccine.id}>
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-start gap-4">
                      <div className="flex items-center justify-center w-12 h-12 rounded-full bg-primary/10">
                        <Syringe className="h-6 w-6 text-primary" />
                      </div>
                      <div>
                        <h3>{vaccine.vaccine}</h3>
                        <p className="text-muted-foreground">
                          Administered: {vaccine.date} • {vaccine.provider}
                        </p>
                        <p className="text-sm text-muted-foreground mt-1">
                          Lot #: {vaccine.lot_number}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <Badge className="bg-green-100 text-green-800 border-green-200">
                        Completed
                      </Badge>
                      <p className="text-sm text-muted-foreground mt-1">
                        Next due: {vaccine.next_due}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Family History Tab */}
        <TabsContent value="family" className="space-y-6">
          <div>
            <h2>Family History</h2>
            <p className="text-muted-foreground">Hereditary conditions and family medical history</p>
          </div>

          <div className="grid gap-4">
            {familyHistory.map((member) => (
              <Card key={member.id}>
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="flex items-center justify-center w-12 h-12 rounded-full bg-accent/20">
                      <Users className="h-6 w-6 text-accent-foreground" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <h3>{member.relative}</h3>
                          <p className="text-primary font-medium">{member.condition}</p>
                        </div>
                        <Badge variant="outline">
                          Onset: {member.age_of_onset}
                        </Badge>
                      </div>
                      <p className="text-muted-foreground">{member.current_status}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Insurance & Documents Tab */}
        <TabsContent value="insurance" className="space-y-6">
          <div>
            <h2>Insurance & Documents</h2>
            <p className="text-muted-foreground">Insurance information and medical documents</p>
          </div>

          <div className="grid gap-6">
            {/* Insurance Information */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Shield className="h-5 w-5 text-primary" />
                  Primary Insurance
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-muted-foreground">Provider</p>
                    <p className="font-medium">{insuranceInfo.primary_insurance.provider}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Policy Number</p>
                    <p className="font-medium">{insuranceInfo.primary_insurance.policy_number}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Group Number</p>
                    <p className="font-medium">{insuranceInfo.primary_insurance.group_number}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Effective Date</p>
                    <p className="font-medium">{insuranceInfo.primary_insurance.effective_date}</p>
                  </div>
                </div>
                <Badge className={getStatusColor(insuranceInfo.primary_insurance.status)}>
                  {insuranceInfo.primary_insurance.status}
                </Badge>
              </CardContent>
            </Card>

            {/* Documents */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileText className="h-5 w-5 text-primary" />
                  Medical Documents
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {insuranceInfo.documents.map((doc) => (
                    <div key={doc.id} className="flex items-center justify-between p-3 border rounded-lg">
                      <div className="flex items-center gap-3">
                        <FileText className="h-5 w-5 text-muted-foreground" />
                        <div>
                          <p className="font-medium">{doc.name}</p>
                          <p className="text-sm text-muted-foreground">
                            {doc.type} • {doc.date} • {doc.size}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Button variant="outline" size="sm">
                          <Eye className="h-4 w-4 mr-2" />
                          View
                        </Button>
                        <Button variant="outline" size="sm">
                          <Download className="h-4 w-4 mr-2" />
                          Download
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}