import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Separator } from "./ui/separator";
import { Input } from "./ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Textarea } from "./ui/textarea";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { toast } from "sonner";
import { 
  X,
  FileText,
  TestTube,
  Brain,
  Activity,
  Camera,
  Download,
  Share,
  Calendar,
  User,
  MapPin,
  Clock,
  Pill,
  AlertTriangle,
  TrendingUp,
  TrendingDown,
  Minus,
  Eye,
  ZoomIn,
  Heart,
  Plus,
  Edit3,
  CheckCircle,
  RefreshCw,
  Send,
  History,
  Package
} from "lucide-react";

interface LabResult {
  id: string;
  test: string;
  value: string;
  unit: string;
  normalRange: string;
  status: "normal" | "high" | "low" | "critical";
  date: string;
}

interface Medication {
  id: string;
  name: string;
  dosage: string;
  frequency: string;
  duration: string;
  instructions: string;
  status?: "active" | "completed" | "discontinued" | "pending";
  prescribedDate?: string;
  refillsRemaining?: number;
  totalRefills?: number;
  pharmacyNotes?: string;
  cost?: string;
}

interface MedicalImage {
  id: string;
  type: "MRI" | "CT" | "X-Ray" | "Ultrasound";
  title: string;
  bodyPart: string;
  imageUrl: string;
  findings: string;
  date: string;
  radiologist: string;
}

interface VisitData {
  id: string;
  date: string;
  type: "visit" | "diagnosis" | "procedure" | "emergency" | "follow-up";
  title: string;
  description: string;
  doctor: string;
  location: string;
  severity?: "low" | "medium" | "high";
  diagnosis: {
    primary: string;
    secondary?: string[];
    icdCode: string;
    notes: string;
  };
  labResults: LabResult[];
  medications: Medication[];
  images: MedicalImage[];
  vitalSigns: {
    bloodPressure: string;
    heartRate: string;
    temperature: string;
    oxygenSaturation: string;
    weight: string;
  };
  followUpInstructions: string;
  nextAppointment?: string;
}

interface VisitDetailsModalProps {
  visit: VisitData;
  isOpen: boolean;
  onClose: () => void;
  onEdit?: (visitData: VisitData) => void;
}

export function VisitDetailsModal({ visit, isOpen, onClose, onEdit }: VisitDetailsModalProps) {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [isAddingMedication, setIsAddingMedication] = useState(false);
  const [medications, setMedications] = useState<Medication[]>(visit.medications.map(med => ({
    ...med,
    status: "active" as const,
    prescribedDate: visit.date.split('T')[0],
    refillsRemaining: 3,
    totalRefills: 3,
    cost: "$" + (Math.random() * 200 + 20).toFixed(2)
  })));
  const [newMedication, setNewMedication] = useState({
    name: "",
    dosage: "",
    frequency: "",
    duration: "",
    instructions: "",
    refills: "3"
  });

  if (!isOpen) return null;

  const getLabResultColor = (status: string) => {
    switch (status) {
      case "normal":
        return "#A4C086";
      case "high":
        return "#ffc107";
      case "low":
        return "#4B7486";
      case "critical":
        return "#dc3545";
      default:
        return "#A4C086";
    }
  };

  const getLabResultIcon = (status: string) => {
    switch (status) {
      case "high":
        return <TrendingUp className="h-3 w-3" />;
      case "low":
        return <TrendingDown className="h-3 w-3" />;
      case "critical":
        return <AlertTriangle className="h-3 w-3" />;
      default:
        return <Minus className="h-3 w-3" />;
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const formatTime = (dateString: string) => {
    return new Date(dateString).toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getMedicationStatusColor = (status: string) => {
    switch (status) {
      case "active": return "#A4C086";
      case "completed": return "#4B7486";
      case "discontinued": return "#dc3545";
      case "pending": return "#ffc107";
      default: return "#A4C086";
    }
  };

  const handleAddMedication = () => {
    if (!newMedication.name || !newMedication.dosage || !newMedication.frequency) {
      toast.error("Please fill in all required fields");
      return;
    }

    const medication: Medication = {
      id: Date.now().toString(),
      name: newMedication.name,
      dosage: newMedication.dosage,
      frequency: newMedication.frequency,
      duration: newMedication.duration || "30 days",
      instructions: newMedication.instructions || "Take as directed",
      status: "pending",
      prescribedDate: new Date().toISOString().split('T')[0],
      refillsRemaining: parseInt(newMedication.refills),
      totalRefills: parseInt(newMedication.refills),
      cost: "$" + (Math.random() * 200 + 20).toFixed(2)
    };

    setMedications([...medications, medication]);
    setNewMedication({
      name: "",
      dosage: "",
      frequency: "",
      duration: "",
      instructions: "",
      refills: "3"
    });
    setIsAddingMedication(false);
    
    toast.success("Medication added successfully", {
      description: `${medication.name} has been added to the prescription.`,
      duration: 4000,
      icon: <CheckCircle className="h-4 w-4" style={{ color: '#A4C086' }} />
    });
  };

  const handleSendPrescription = () => {
    const pendingMeds = medications.filter(med => med.status === "pending");
    if (pendingMeds.length === 0) {
      toast.error("No pending medications to send");
      return;
    }

    // Update pending medications to active
    setMedications(medications.map(med => 
      med.status === "pending" ? { ...med, status: "active" as const } : med
    ));

    toast.success("Prescription sent successfully", {
      description: `${pendingMeds.length} medication(s) sent to pharmacy.`,
      duration: 4000,
      icon: <Send className="h-4 w-4" style={{ color: '#A4C086' }} />
    });
  };

  const handleRefillRequest = (medicationId: string) => {
    setMedications(medications.map(med => 
      med.id === medicationId && med.refillsRemaining && med.refillsRemaining > 0
        ? { ...med, refillsRemaining: med.refillsRemaining - 1 }
        : med
    ));

    toast.success("Refill requested", {
      description: "Refill request has been sent to the pharmacy.",
      duration: 3000
    });
  };

  const commonMedications = [
    "Metformin", "Lisinopril", "Atorvastatin", "Amlodipine", "Metoprolol",
    "Omeprazole", "Levothyroxine", "Hydrochlorothiazide", "Losartan", "Gabapentin"
  ];

  const frequencies = [
    "Once daily", "Twice daily", "Three times daily", "Four times daily",
    "Every 8 hours", "Every 12 hours", "As needed", "Weekly"
  ];

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-2 lg:p-4">
      <div className="w-full max-w-6xl h-[95vh] bg-white rounded-lg shadow-xl flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-4 lg:p-6 border-b bg-[rgba(164,192,134,0.15)]">
          <div className="flex items-center space-x-3">
            <div className="p-2 rounded-lg bg-[#4B7486]/20">
              <FileText className="h-5 w-5 lg:h-6 lg:w-6" style={{ color: '#4B7486' }} />
            </div>
            <div>
              <h2 className="text-lg lg:text-xl font-semibold text-gray-900">{visit.title}</h2>
              <div className="flex items-center space-x-2 text-sm text-gray-600">
                <Calendar className="h-3 w-3" />
                <span>{formatDate(visit.date)} at {formatTime(visit.date)}</span>
                <span>•</span>
                <User className="h-3 w-3" />
                <span>{visit.doctor}</span>
                <span>•</span>
                <MapPin className="h-3 w-3" />
                <span>{visit.location}</span>
              </div>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            {onEdit && (
              <Button 
                onClick={() => onEdit(visit)}
                className="bg-[#F3C788] hover:bg-[#F3C788]/80 text-black"
                size="sm"
              >
                <Edit3 className="h-4 w-4 mr-2" />
                Edit Event
              </Button>
            )}
            <Button variant="outline" size="sm" className="hidden lg:flex">
              <Download className="h-4 w-4 mr-2" />
              Export
            </Button>
            <Button variant="outline" size="sm" className="hidden lg:flex">
              <Share className="h-4 w-4 mr-2" />
              Share
            </Button>
            <Button variant="ghost" size="sm" onClick={onClose}>
              <X className="h-4 w-4 lg:h-5 lg:w-5" />
            </Button>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-hidden">
          <Tabs defaultValue="overview" className="h-full flex flex-col">
            <div className="px-4 lg:px-6 border-b">
              <TabsList className="grid w-full grid-cols-4 lg:grid-cols-5 max-w-2xl">
                <TabsTrigger value="overview" className="text-xs lg:text-sm">
                  <FileText className="h-3 w-3 lg:h-4 lg:w-4 mr-1 lg:mr-2" />
                  <span className="hidden sm:inline">Overview</span>
                </TabsTrigger>
                <TabsTrigger value="lab-results" className="text-xs lg:text-sm">
                  <TestTube className="h-3 w-3 lg:h-4 lg:w-4 mr-1 lg:mr-2" />
                  <span className="hidden sm:inline">Lab Results</span>
                </TabsTrigger>
                <TabsTrigger value="imaging" className="text-xs lg:text-sm">
                  <Camera className="h-3 w-3 lg:h-4 lg:w-4 mr-1 lg:mr-2" />
                  <span className="hidden sm:inline">Imaging</span>
                </TabsTrigger>
                <TabsTrigger value="medications" className="text-xs lg:text-sm">
                  <Pill className="h-3 w-3 lg:h-4 lg:w-4 mr-1 lg:mr-2" />
                  <span className="hidden sm:inline">Medications</span>
                </TabsTrigger>
                <TabsTrigger value="vitals" className="text-xs lg:text-sm hidden lg:flex">
                  <Heart className="h-4 w-4 mr-2" />
                  Vitals
                </TabsTrigger>
              </TabsList>
            </div>

            <div className="flex-1 overflow-y-auto p-4 lg:p-6">
              {/* Overview Tab */}
              <TabsContent value="overview" className="mt-0 space-y-4 lg:space-y-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-6">
                  {/* Visit Summary */}
                  <Card className="bg-white/60 backdrop-blur-sm border border-[#092d13]/20 shadow-lg">
                    <CardHeader className="pb-3">
                      <CardTitle className="text-base lg:text-lg">Visit Summary</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div>
                        <h4 className="font-medium text-gray-900 mb-2">Chief Complaint</h4>
                        <p className="text-sm text-gray-700">{visit.description}</p>
                      </div>
                      <Separator />
                      <div>
                        <h4 className="font-medium text-gray-900 mb-2">Primary Diagnosis</h4>
                        <div className="flex items-center space-x-2">
                          <Badge 
                            variant="outline"
                            style={{ 
                              backgroundColor: '#A4C086' + "20",
                              color: '#A4C086',
                              borderColor: '#A4C086'
                            }}
                          >
                            {visit.diagnosis.icdCode}
                          </Badge>
                          <span className="text-sm font-medium">{visit.diagnosis.primary}</span>
                        </div>
                      </div>
                      {visit.diagnosis.secondary && visit.diagnosis.secondary.length > 0 && (
                        <div>
                          <h4 className="font-medium text-gray-900 mb-2">Secondary Diagnoses</h4>
                          <div className="space-y-1">
                            {visit.diagnosis.secondary.map((diagnosis, index) => (
                              <div key={index} className="text-sm text-gray-700">• {diagnosis}</div>
                            ))}
                          </div>
                        </div>
                      )}
                    </CardContent>
                  </Card>

                  {/* Clinical Notes */}
                  <Card className="bg-white/60 backdrop-blur-sm border border-[#092d13]/20 shadow-lg">
                    <CardHeader className="pb-3">
                      <CardTitle className="text-base lg:text-lg">Clinical Notes</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div>
                        <h4 className="font-medium text-gray-900 mb-2">Assessment</h4>
                        <p className="text-sm text-gray-700">{visit.diagnosis.notes}</p>
                      </div>
                      <Separator />
                      <div>
                        <h4 className="font-medium text-gray-900 mb-2">Follow-up Instructions</h4>
                        <p className="text-sm text-gray-700">{visit.followUpInstructions}</p>
                      </div>
                      {visit.nextAppointment && (
                        <>
                          <Separator />
                          <div>
                            <h4 className="font-medium text-gray-900 mb-2">Next Appointment</h4>
                            <div className="flex items-center space-x-2 text-sm text-gray-700">
                              <Calendar className="h-3 w-3" />
                              <span>{formatDate(visit.nextAppointment)}</span>
                            </div>
                          </div>
                        </>
                      )}
                    </CardContent>
                  </Card>
                </div>

                {/* Vital Signs - Mobile View */}
                <Card className="lg:hidden bg-white/60 backdrop-blur-sm border border-[#092d13]/20 shadow-lg">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-base">Vital Signs</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-2 gap-3">
                      <div className="text-center p-3 rounded-lg bg-gray-50">
                        <div className="text-sm text-gray-600">Blood Pressure</div>
                        <div className="font-semibold">{visit.vitalSigns.bloodPressure}</div>
                      </div>
                      <div className="text-center p-3 rounded-lg bg-gray-50">
                        <div className="text-sm text-gray-600">Heart Rate</div>
                        <div className="font-semibold">{visit.vitalSigns.heartRate}</div>
                      </div>
                      <div className="text-center p-3 rounded-lg bg-gray-50">
                        <div className="text-sm text-gray-600">Temperature</div>
                        <div className="font-semibold">{visit.vitalSigns.temperature}</div>
                      </div>
                      <div className="text-center p-3 rounded-lg bg-gray-50">
                        <div className="text-sm text-gray-600">O2 Saturation</div>
                        <div className="font-semibold">{visit.vitalSigns.oxygenSaturation}</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Lab Results Tab */}
              <TabsContent value="lab-results" className="mt-0">
                <Card className="bg-white/60 backdrop-blur-sm border border-[#092d13]/20 shadow-lg">
                  <CardHeader className="pb-3">
                    <CardTitle className="flex items-center space-x-2">
                      <TestTube className="h-5 w-5" style={{ color: '#4B7486' }} />
                      <span>Laboratory Results</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {visit.labResults.map((result) => (
                        <div key={result.id} className="flex items-center justify-between p-3 rounded-lg border border-gray-200">
                          <div className="flex-1">
                            <div className="flex items-center space-x-2 mb-1">
                              <h4 className="font-medium text-gray-900">{result.test}</h4>
                              <Badge 
                                variant="outline"
                                style={{ 
                                  backgroundColor: getLabResultColor(result.status) + "20",
                                  color: getLabResultColor(result.status),
                                  borderColor: getLabResultColor(result.status)
                                }}
                                className="flex items-center space-x-1"
                              >
                                {getLabResultIcon(result.status)}
                                <span>{result.status}</span>
                              </Badge>
                            </div>
                            <div className="text-sm text-gray-600">
                              Normal range: {result.normalRange}
                            </div>
                            <div className="text-xs text-gray-500">
                              {formatDate(result.date)}
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="font-semibold text-lg">
                              {result.value} {result.unit}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Imaging Tab */}
              <TabsContent value="imaging" className="mt-0">
                <div className="space-y-4">
                  {visit.images.map((image) => (
                    <Card key={image.id} className="bg-white/60 backdrop-blur-sm border border-[#092d13]/20 shadow-lg">
                      <CardHeader className="pb-3">
                        <div className="flex items-center justify-between">
                          <CardTitle className="flex items-center space-x-2">
                            <Brain className="h-5 w-5" style={{ color: '#092D13' }} />
                            <span>{image.title}</span>
                            <Badge variant="outline">{image.type}</Badge>
                          </CardTitle>
                          <Button variant="outline" size="sm">
                            <Eye className="h-4 w-4 mr-2" />
                            View Full
                          </Button>
                        </div>
                        <div className="text-sm text-gray-600">
                          {image.bodyPart} • {formatDate(image.date)} • Dr. {image.radiologist}
                        </div>
                      </CardHeader>
                      <CardContent>
                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                          <div className="lg:col-span-1">
                            <div 
                              className="relative aspect-square rounded-lg overflow-hidden bg-gray-100 cursor-pointer hover:opacity-90 transition-opacity"
                              onClick={() => setSelectedImage(image.imageUrl)}
                            >
                              <ImageWithFallback
                                src={image.imageUrl}
                                alt={image.title}
                                className="w-full h-full object-cover"
                              />
                              <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-0 hover:bg-opacity-20 transition-all">
                                <ZoomIn className="h-8 w-8 text-white opacity-0 hover:opacity-100 transition-opacity" />
                              </div>
                            </div>
                          </div>
                          <div className="lg:col-span-2 space-y-3">
                            <div>
                              <h4 className="font-medium text-gray-900 mb-2">Findings</h4>
                              <p className="text-sm text-gray-700">{image.findings}</p>
                            </div>
                            <div className="flex flex-wrap gap-2 pt-2">
                              <Button variant="outline" size="sm">
                                <Download className="h-3 w-3 mr-1" />
                                Download
                              </Button>
                              <Button variant="outline" size="sm">
                                <Share className="h-3 w-3 mr-1" />
                                Share
                              </Button>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>

              {/* Medications Tab */}
              <TabsContent value="medications" className="mt-0 space-y-4">
                {/* Header with Actions */}
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold flex items-center space-x-2">
                    <Pill className="h-5 w-5" style={{ color: '#092D13' }} />
                    <span>Medication Management</span>
                  </h3>
                  <div className="flex items-center space-x-2">
                    <Button 
                      size="sm" 
                      variant="outline"
                      onClick={() => setIsAddingMedication(true)}
                      className="border-[#A4C086] text-[#A4C086] hover:bg-[#A4C086]/10"
                    >
                      <Plus className="h-4 w-4 mr-2" />
                      Add Medication
                    </Button>
                    <Button 
                      size="sm"
                      onClick={handleSendPrescription}
                      className="bg-[#F3C788] hover:bg-[#F3C788]/80 text-black"
                      disabled={!medications.some(med => med.status === "pending")}
                    >
                      <Send className="h-4 w-4 mr-2" />
                      Send to Pharmacy
                    </Button>
                  </div>
                </div>

                {/* Add New Medication Form */}
                {isAddingMedication && (
                  <Card className="bg-white/70 backdrop-blur-sm border border-[#A4C086]/50 shadow-lg">
                    <CardHeader className="pb-3">
                      <CardTitle className="flex items-center justify-between">
                        <span className="text-base">Add New Medication</span>
                        <Button 
                          variant="ghost" 
                          size="sm" 
                          onClick={() => setIsAddingMedication(false)}
                        >
                          <X className="h-4 w-4" />
                        </Button>
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="text-sm font-medium mb-2 block">Medication Name *</label>
                          <Select 
                            value={newMedication.name}
                            onValueChange={(value) => setNewMedication({...newMedication, name: value})}
                          >
                            <SelectTrigger>
                              <SelectValue placeholder="Select or type medication name" />
                            </SelectTrigger>
                            <SelectContent>
                              {commonMedications.map(med => (
                                <SelectItem key={med} value={med}>{med}</SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>
                        <div>
                          <label className="text-sm font-medium mb-2 block">Dosage *</label>
                          <Input
                            placeholder="e.g., 500mg, 10mg"
                            value={newMedication.dosage}
                            onChange={(e) => setNewMedication({...newMedication, dosage: e.target.value})}
                          />
                        </div>
                        <div>
                          <label className="text-sm font-medium mb-2 block">Frequency *</label>
                          <Select 
                            value={newMedication.frequency}
                            onValueChange={(value) => setNewMedication({...newMedication, frequency: value})}
                          >
                            <SelectTrigger>
                              <SelectValue placeholder="Select frequency" />
                            </SelectTrigger>
                            <SelectContent>
                              {frequencies.map(freq => (
                                <SelectItem key={freq} value={freq}>{freq}</SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>
                        <div>
                          <label className="text-sm font-medium mb-2 block">Duration</label>
                          <Input
                            placeholder="e.g., 30 days, 3 months"
                            value={newMedication.duration}
                            onChange={(e) => setNewMedication({...newMedication, duration: e.target.value})}
                          />
                        </div>
                        <div>
                          <label className="text-sm font-medium mb-2 block">Refills</label>
                          <Select 
                            value={newMedication.refills}
                            onValueChange={(value) => setNewMedication({...newMedication, refills: value})}
                          >
                            <SelectTrigger>
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="0">No refills</SelectItem>
                              <SelectItem value="1">1 refill</SelectItem>
                              <SelectItem value="2">2 refills</SelectItem>
                              <SelectItem value="3">3 refills</SelectItem>
                              <SelectItem value="5">5 refills</SelectItem>
                              <SelectItem value="11">11 refills (1 year)</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                      <div>
                        <label className="text-sm font-medium mb-2 block">Special Instructions</label>
                        <Textarea
                          placeholder="Additional instructions for the patient..."
                          value={newMedication.instructions}
                          onChange={(e) => setNewMedication({...newMedication, instructions: e.target.value})}
                          rows={2}
                        />
                      </div>
                      <div className="flex items-center justify-end space-x-2 pt-2">
                        <Button 
                          variant="outline" 
                          onClick={() => setIsAddingMedication(false)}
                        >
                          Cancel
                        </Button>
                        <Button 
                          onClick={handleAddMedication}
                          className="bg-[#F3C788] hover:bg-[#F3C788]/80 text-black"
                        >
                          <Plus className="h-4 w-4 mr-2" />
                          Add Medication
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                )}

                {/* Current Medications List */}
                <Card className="bg-white/60 backdrop-blur-sm border border-[#092d13]/20 shadow-lg">
                  <CardHeader className="pb-3">
                    <CardTitle className="flex items-center justify-between">
                      <span className="flex items-center space-x-2">
                        <Package className="h-5 w-5" style={{ color: '#092D13' }} />
                        <span>Current Prescriptions ({medications.length})</span>
                      </span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {medications.length === 0 ? (
                        <div className="text-center py-8">
                          <Pill className="h-12 w-12 mx-auto text-gray-400 mb-4" />
                          <p className="text-gray-500">No medications prescribed</p>
                        </div>
                      ) : (
                        medications.map((medication) => (
                          <div key={medication.id} className="p-4 rounded-lg border border-gray-200">
                            <div className="flex items-start justify-between mb-3">
                              <div className="flex-1">
                                <div className="flex items-center space-x-2 mb-2">
                                  <h4 className="font-semibold text-gray-900">{medication.name}</h4>
                                  <Badge 
                                    variant="outline"
                                    style={{ 
                                      backgroundColor: getMedicationStatusColor(medication.status || "active") + "20",
                                      color: getMedicationStatusColor(medication.status || "active"),
                                      borderColor: getMedicationStatusColor(medication.status || "active")
                                    }}
                                  >
                                    {medication.status || "Active"}
                                  </Badge>
                                </div>
                                <div className="text-sm text-gray-600 mb-2">
                                  <span className="font-medium">{medication.dosage}</span> • {medication.frequency} • {medication.duration}
                                </div>
                                <div className="text-sm text-gray-700 mb-3">
                                  <span className="font-medium">Instructions:</span> {medication.instructions}
                                </div>
                                
                                {/* Prescription Details */}
                                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-xs text-gray-600 bg-gray-50 p-3 rounded">
                                  <div>
                                    <span className="font-medium">Prescribed:</span>
                                    <div>{medication.prescribedDate ? formatDate(medication.prescribedDate) : 'N/A'}</div>
                                  </div>
                                  <div>
                                    <span className="font-medium">Refills:</span>
                                    <div>{medication.refillsRemaining}/{medication.totalRefills}</div>
                                  </div>
                                  <div>
                                    <span className="font-medium">Est. Cost:</span>
                                    <div>{medication.cost || 'N/A'}</div>
                                  </div>
                                  <div>
                                    <span className="font-medium">Status:</span>
                                    <div className="capitalize">{medication.status || 'Active'}</div>
                                  </div>
                                </div>
                              </div>
                            </div>
                            
                            {/* Action Buttons */}
                            <div className="flex items-center justify-between pt-3 border-t border-gray-200">
                              <div className="flex items-center space-x-2">
                                <Button variant="outline" size="sm">
                                  <Edit3 className="h-3 w-3 mr-1" />
                                  Edit
                                </Button>
                                <Button 
                                  variant="outline" 
                                  size="sm"
                                  onClick={() => handleRefillRequest(medication.id)}
                                  disabled={!medication.refillsRemaining || medication.refillsRemaining === 0}
                                >
                                  <RefreshCw className="h-3 w-3 mr-1" />
                                  Request Refill
                                </Button>
                              </div>
                              <Button variant="outline" size="sm">
                                <History className="h-3 w-3 mr-1" />
                                View History
                              </Button>
                            </div>
                          </div>
                        ))
                      )}
                    </div>
                  </CardContent>
                </Card>

                {/* Prescription Summary */}
                {medications.filter(med => med.status === "pending").length > 0 && (
                  <Card className="bg-[#F3C788]/10 border border-[#F3C788]/30 shadow-lg">
                    <CardHeader className="pb-3">
                      <CardTitle className="flex items-center space-x-2 text-[#092D13]">
                        <AlertTriangle className="h-5 w-5" />
                        <span>Pending Prescriptions</span>
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-gray-700 mb-4">
                        You have {medications.filter(med => med.status === "pending").length} pending medication(s) 
                        that need to be sent to the pharmacy.
                      </p>
                      <div className="space-y-2">
                        {medications
                          .filter(med => med.status === "pending")
                          .map(med => (
                            <div key={med.id} className="text-sm">
                              • <span className="font-medium">{med.name}</span> - {med.dosage} {med.frequency}
                            </div>
                          ))
                        }
                      </div>
                      <Button 
                        className="mt-4 bg-[#F3C788] hover:bg-[#F3C788]/80 text-black"
                        onClick={handleSendPrescription}
                      >
                        <Send className="h-4 w-4 mr-2" />
                        Send All to Pharmacy
                      </Button>
                    </CardContent>
                  </Card>
                )}
              </TabsContent>

              {/* Vitals Tab - Desktop Only */}
              <TabsContent value="vitals" className="mt-0 hidden lg:block">
                <Card className="bg-white/60 backdrop-blur-sm border border-[#092d13]/20 shadow-lg">
                  <CardHeader className="pb-3">
                    <CardTitle className="flex items-center space-x-2">
                      <Heart className="h-5 w-5" style={{ color: '#dc3545' }} />
                      <span>Vital Signs</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                      <div className="text-center p-6 rounded-lg" style={{ backgroundColor: '#F9F9F9' }}>
                        <Activity className="h-8 w-8 mx-auto mb-3" style={{ color: '#dc3545' }} />
                        <div className="text-lg font-semibold">{visit.vitalSigns.bloodPressure}</div>
                        <div className="text-sm text-gray-600">Blood Pressure (mmHg)</div>
                      </div>
                      <div className="text-center p-6 rounded-lg" style={{ backgroundColor: '#F9F9F9' }}>
                        <Heart className="h-8 w-8 mx-auto mb-3" style={{ color: '#dc3545' }} />
                        <div className="text-lg font-semibold">{visit.vitalSigns.heartRate}</div>
                        <div className="text-sm text-gray-600">Heart Rate (bpm)</div>
                      </div>
                      <div className="text-center p-6 rounded-lg" style={{ backgroundColor: '#F9F9F9' }}>
                        <Clock className="h-8 w-8 mx-auto mb-3" style={{ color: '#4B7486' }} />
                        <div className="text-lg font-semibold">{visit.vitalSigns.temperature}</div>
                        <div className="text-sm text-gray-600">Temperature (°F)</div>
                      </div>
                      <div className="text-center p-6 rounded-lg" style={{ backgroundColor: '#F9F9F9' }}>
                        <Activity className="h-8 w-8 mx-auto mb-3" style={{ color: '#A4C086' }} />
                        <div className="text-lg font-semibold">{visit.vitalSigns.oxygenSaturation}</div>
                        <div className="text-sm text-gray-600">O2 Saturation (%)</div>
                      </div>
                      <div className="text-center p-6 rounded-lg" style={{ backgroundColor: '#F9F9F9' }}>
                        <User className="h-8 w-8 mx-auto mb-3" style={{ color: '#4B7486' }} />
                        <div className="text-lg font-semibold">{visit.vitalSigns.weight}</div>
                        <div className="text-sm text-gray-600">Weight (lbs)</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </div>
          </Tabs>
        </div>
      </div>

      {/* Image Modal */}
      {selectedImage && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-75 z-60 flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <div className="max-w-4xl max-h-full">
            <ImageWithFallback
              src={selectedImage}
              alt="Medical Image"
              className="max-w-full max-h-full object-contain rounded-lg"
            />
          </div>
        </div>
      )}
    </div>
  );
}