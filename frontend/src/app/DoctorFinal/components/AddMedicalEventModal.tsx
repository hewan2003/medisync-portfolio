import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Checkbox } from "./ui/checkbox";
import { Badge } from "./ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Separator } from "./ui/separator";
import { Calendar } from "./ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "./ui/popover";
import { toast } from "sonner";
import { 
  X,
  Calendar as CalendarIcon,
  FileText,
  TestTube,
  Camera,
  Pill,
  Clock,
  Plus,
  Minus,
  Save,
  AlertTriangle,
  Stethoscope,
  Activity,
  Brain,
  Heart,
  Eye,
  Bone,
  Zap,
  CheckCircle2,
  ArrowRight
} from "lucide-react";

interface LabTest {
  id: string;
  name: string;
  category: string;
  description: string;
  selected: boolean;
  urgent: boolean;
  reason: string;
  status?: "pending" | "processing" | "completed" | "cancelled";
  orderTime?: string;
  estimatedTime?: string;
}

interface ImagingStudy {
  id: string;
  name: string;
  type: "MRI" | "CT" | "X-Ray" | "Ultrasound" | "Mammography" | "PET";
  bodyPart: string;
  description: string;
  selected: boolean;
  urgent: boolean;
  clinicalIndication: string;
  contrast: boolean;
  status?: "pending" | "scheduled" | "in-progress" | "completed" | "cancelled";
  orderTime?: string;
  scheduledTime?: string;
}

interface Medication {
  id: string;
  name: string;
  dosage: string;
  frequency: string;
  duration: string;
  instructions: string;
}

interface AddMedicalEventModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (eventData: any) => void;
  patientId: string;
  editMode?: boolean;
  initialData?: any;
}

export function AddMedicalEventModal({ isOpen, onClose, onSave, patientId, editMode = false, initialData }: AddMedicalEventModalProps) {
  const [selectedDate, setSelectedDate] = useState<Date>(
    editMode && initialData ? new Date(initialData.date) : new Date()
  );
  const [eventType, setEventType] = useState<string>(
    editMode && initialData ? initialData.type : ""
  );
  const [title, setTitle] = useState(
    editMode && initialData ? initialData.title : ""
  );
  const [description, setDescription] = useState(
    editMode && initialData ? initialData.description : ""
  );
  const [doctor, setDoctor] = useState(
    editMode && initialData ? initialData.doctor : ""
  );
  const [location, setLocation] = useState(
    editMode && initialData ? initialData.location : ""
  );
  const [hospital, setHospital] = useState(
    editMode && initialData ? initialData.hospital || "" : ""
  );
  const [primaryDiagnosis, setPrimaryDiagnosis] = useState(
    editMode && initialData ? initialData.diagnosis?.primary || "" : ""
  );
  const [icdCode, setIcdCode] = useState(
    editMode && initialData ? initialData.diagnosis?.icdCode || "" : ""
  );
  const [clinicalNotes, setClinicalNotes] = useState(
    editMode && initialData ? initialData.diagnosis?.notes || "" : ""
  );
  const [followUpInstructions, setFollowUpInstructions] = useState(
    editMode && initialData ? initialData.followUpInstructions || "" : ""
  );
  const [nextAppointmentDate, setNextAppointmentDate] = useState<Date | undefined>(
    editMode && initialData && initialData.nextAppointment 
      ? new Date(initialData.nextAppointment) 
      : undefined
  );
  const [medications, setMedications] = useState<Medication[]>(
    editMode && initialData ? initialData.medications || [] : []
  );
  const [vitalSigns, setVitalSigns] = useState({
    bloodPressure: editMode && initialData ? initialData.vitalSigns?.bloodPressure || "" : "",
    heartRate: editMode && initialData ? initialData.vitalSigns?.heartRate || "" : "",
    temperature: editMode && initialData ? initialData.vitalSigns?.temperature || "" : "",
    oxygenSaturation: editMode && initialData ? initialData.vitalSigns?.oxygenSaturation || "" : "",
    weight: editMode && initialData ? initialData.vitalSigns?.weight || "" : ""
  });

  const [labTests, setLabTests] = useState<LabTest[]>([
    {
      id: "1",
      name: "Complete Blood Count (CBC)",
      category: "Hematology",
      description: "Measures different components of blood including white blood cells, red blood cells, and platelets",
      selected: false,
      urgent: false,
      reason: ""
    },
    {
      id: "2",
      name: "Basic Metabolic Panel (BMP)",
      category: "Chemistry",
      description: "Tests glucose, electrolytes, and kidney function markers",
      selected: false,
      urgent: false,
      reason: ""
    },
    {
      id: "3",
      name: "Lipid Panel",
      category: "Chemistry",
      description: "Cholesterol and triglyceride levels",
      selected: false,
      urgent: false,
      reason: ""
    },
    {
      id: "4",
      name: "HbA1c",
      category: "Chemistry",
      description: "Average blood glucose over 2-3 months",
      selected: false,
      urgent: false,
      reason: ""
    },
    {
      id: "5",
      name: "Thyroid Function Tests (TFT)",
      category: "Endocrinology",
      description: "TSH, T3, T4 levels",
      selected: false,
      urgent: false,
      reason: ""
    },
    {
      id: "6",
      name: "Liver Function Tests (LFT)",
      category: "Chemistry",
      description: "ALT, AST, bilirubin, alkaline phosphatase",
      selected: false,
      urgent: false,
      reason: ""
    },
    {
      id: "7",
      name: "Cardiac Enzymes",
      category: "Cardiology",
      description: "Troponin I, CK-MB for cardiac assessment",
      selected: false,
      urgent: false,
      reason: ""
    },
    {
      id: "8",
      name: "Inflammatory Markers",
      category: "Immunology",
      description: "ESR, CRP for inflammation assessment",
      selected: false,
      urgent: false,
      reason: ""
    }
  ]);

  const [imagingStudies, setImagingStudies] = useState<ImagingStudy[]>([
    {
      id: "1",
      name: "Brain MRI",
      type: "MRI",
      bodyPart: "Brain",
      description: "Detailed brain imaging for neurological assessment",
      selected: false,
      urgent: false,
      clinicalIndication: "",
      contrast: false
    },
    {
      id: "2",
      name: "Chest CT",
      type: "CT",
      bodyPart: "Chest",
      description: "Cross-sectional chest imaging",
      selected: false,
      urgent: false,
      clinicalIndication: "",
      contrast: false
    },
    {
      id: "3",
      name: "Chest X-Ray",
      type: "X-Ray",
      bodyPart: "Chest",
      description: "Standard chest radiograph",
      selected: false,
      urgent: false,
      clinicalIndication: "",
      contrast: false
    },
    {
      id: "4",
      name: "Abdominal Ultrasound",
      type: "Ultrasound",
      bodyPart: "Abdomen",
      description: "Ultrasound examination of abdominal organs",
      selected: false,
      urgent: false,
      clinicalIndication: "",
      contrast: false
    },
    {
      id: "5",
      name: "Cardiac Echo",
      type: "Ultrasound",
      bodyPart: "Heart",
      description: "Echocardiogram for cardiac function assessment",
      selected: false,
      urgent: false,
      clinicalIndication: "",
      contrast: false
    },
    {
      id: "6",
      name: "Spine MRI",
      type: "MRI",
      bodyPart: "Spine",
      description: "MRI of cervical, thoracic, or lumbar spine",
      selected: false,
      urgent: false,
      clinicalIndication: "",
      contrast: false
    },
    {
      id: "7",
      name: "Bone X-Ray",
      type: "X-Ray",
      bodyPart: "Extremities",
      description: "X-ray of bones and joints",
      selected: false,
      urgent: false,
      clinicalIndication: "",
      contrast: false
    },
    {
      id: "8",
      name: "Abdominal CT",
      type: "CT",
      bodyPart: "Abdomen",
      description: "CT scan of abdomen and pelvis",
      selected: false,
      urgent: false,
      clinicalIndication: "",
      contrast: false
    }
  ]);

  if (!isOpen) return null;

  const getTypeIcon = (type: string) => {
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

  const getImagingIcon = (type: string) => {
    switch (type) {
      case "MRI":
        return <Brain className="h-4 w-4" />;
      case "CT":
        return <Zap className="h-4 w-4" />;
      case "X-Ray":
        return <Bone className="h-4 w-4" />;
      case "Ultrasound":
        return <Heart className="h-4 w-4" />;
      default:
        return <Camera className="h-4 w-4" />;
    }
  };

  const addMedication = () => {
    const newMedication: Medication = {
      id: Date.now().toString(),
      name: "",
      dosage: "",
      frequency: "",
      duration: "",
      instructions: ""
    };
    setMedications([...medications, newMedication]);
  };

  const removeMedication = (id: string) => {
    setMedications(medications.filter(med => med.id !== id));
  };

  const updateMedication = (id: string, field: keyof Medication, value: string) => {
    setMedications(medications.map(med => 
      med.id === id ? { ...med, [field]: value } : med
    ));
  };

  const updateLabTest = (id: string, field: keyof LabTest, value: any) => {
    setLabTests(labTests.map(test => 
      test.id === id ? { ...test, [field]: value } : test
    ));
  };

  const updateImagingStudy = (id: string, field: keyof ImagingStudy, value: any) => {
    setImagingStudies(imagingStudies.map(study => 
      study.id === id ? { ...study, [field]: value } : study
    ));
  };

  const updateVitalSigns = (field: string, value: string) => {
    setVitalSigns(prev => ({ ...prev, [field]: value }));
  };

  const handleSave = () => {
    const selectedLabTests = labTests.filter(test => test.selected);
    const selectedImagingStudies = imagingStudies.filter(study => study.selected);

    // Validate lab tests have clinical indications
    if (selectedLabTests.length > 0) {
      const testsWithoutReason = selectedLabTests.filter(test => !test.reason.trim());
      if (testsWithoutReason.length > 0) {
        toast.error("Missing clinical indications for lab tests", {
          description: "Please provide clinical indications for all selected lab tests.",
        });
        return;
      }
    }

    // Validate imaging studies have clinical indications
    if (selectedImagingStudies.length > 0) {
      const studiesWithoutIndication = selectedImagingStudies.filter(study => !study.clinicalIndication.trim());
      if (studiesWithoutIndication.length > 0) {
        toast.error("Missing clinical indications for imaging studies", {
          description: "Please provide clinical indications for all selected imaging studies.",
        });
        return;
      }
    }

    // Auto-send lab requests if there are any selected
    if (selectedLabTests.length > 0) {
      const now = new Date();
      const estimatedTimes = {
        "Complete Blood Count (CBC)": "2-4 hours",
        "Basic Metabolic Panel (BMP)": "2-4 hours", 
        "Lipid Panel": "4-6 hours",
        "HbA1c": "6-8 hours",
        "Thyroid Function Tests (TFT)": "24-48 hours",
        "Liver Function Tests (LFT)": "4-6 hours",
        "Cardiac Enzymes": "1-2 hours",
        "Inflammatory Markers": "4-8 hours"
      };

      // Update selected tests with status and timing information
      setLabTests(labTests.map(test => {
        if (test.selected) {
          return {
            ...test,
            status: "processing" as const,
            orderTime: now.toISOString(),
            estimatedTime: estimatedTimes[test.name as keyof typeof estimatedTimes] || "4-6 hours",
            selected: false // Unselect after sending
          };
        }
        return test;
      }));

      toast.success(`${selectedLabTests.length} lab test requests sent`, {
        description: "Lab orders have been submitted to the laboratory department.",
        duration: 4000,
        icon: <CheckCircle2 className="h-4 w-4" style={{ color: '#A4C086' }} />
      });

      // Start mock processing simulation
      selectedLabTests.forEach((test, index) => {
        setTimeout(() => {
          setLabTests(prev => prev.map(t => 
            t.id === test.id ? { ...t, status: "completed" as const } : t
          ));
          
          if (index === selectedLabTests.length - 1) {
            toast.success("Lab results available", {
              description: `Results for ${selectedLabTests.length} test(s) are now ready for review.`,
              duration: 5000,
              icon: <TestTube className="h-4 w-4" style={{ color: '#A4C086' }} />
            });
          }
        }, (Math.random() * 30000) + 10000);
      });
    }

    // Auto-send imaging requests if there are any selected
    if (selectedImagingStudies.length > 0) {
      const now = new Date();
      
      const generateScheduledTime = () => {
        const scheduledDate = new Date(now);
        scheduledDate.setDate(scheduledDate.getDate() + Math.floor(Math.random() * 3) + 1);
        scheduledDate.setHours(8 + Math.floor(Math.random() * 10), Math.floor(Math.random() * 60));
        return scheduledDate.toISOString();
      };

      // Update selected studies with status and timing information
      setImagingStudies(imagingStudies.map(study => {
        if (study.selected) {
          return {
            ...study,
            status: "scheduled" as const,
            orderTime: now.toISOString(),
            scheduledTime: generateScheduledTime(),
            selected: false // Unselect after sending
          };
        }
        return study;
      }));

      toast.success(`${selectedImagingStudies.length} imaging requests sent`, {
        description: "Imaging orders have been submitted to the radiology department.",
        duration: 4000,
        icon: <CheckCircle2 className="h-4 w-4" style={{ color: '#A4C086' }} />
      });

      // Show scheduling confirmation
      setTimeout(() => {
        toast.success("Imaging studies scheduled", {
          description: `${selectedImagingStudies.length} imaging study(ies) have been scheduled. Patient will be notified.`,
          duration: 5000,
          icon: <Camera className="h-4 w-4" style={{ color: '#4B7486' }} />
        });
      }, 2000);

      // Simulate completion after some time
      selectedImagingStudies.forEach((study, index) => {
        setTimeout(() => {
          setImagingStudies(prev => prev.map(s => 
            s.id === study.id ? { ...s, status: "completed" as const } : s
          ));
          
          if (index === selectedImagingStudies.length - 1) {
            toast.success("Imaging results available", {
              description: `Results for ${selectedImagingStudies.length} imaging study(ies) are ready for review.`,
              duration: 5000,
              icon: <Camera className="h-4 w-4" style={{ color: '#A4C086' }} />
            });
          }
        }, (Math.random() * 60000) + 20000);
      });
    }

    const eventData = {
      id: editMode && initialData ? initialData.id : Date.now().toString(),
      date: selectedDate.toISOString(),
      type: eventType,
      title,
      description,
      doctor: doctor || "Dr. Current User", // In real app, get from user context
      location: location || "Current Clinic", // In real app, get from clinic context
      hospital: hospital || "RAK Medical Hospital", // Default hospital
      diagnosis: {
        primary: primaryDiagnosis,
        secondary: editMode && initialData ? initialData.diagnosis?.secondary || [] : [],
        icdCode,
        notes: clinicalNotes
      },
      labTests: selectedLabTests,
      imagingStudies: selectedImagingStudies,
      medications,
      vitalSigns,
      followUpInstructions,
      nextAppointment: nextAppointmentDate?.toISOString()
    };

    onSave(eventData);
    onClose();
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-US', {
      weekday: 'short',
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const selectedLabCount = labTests.filter(test => test.selected).length;
  const selectedImagingCount = imagingStudies.filter(study => study.selected).length;
  const pendingLabTests = labTests.filter(test => test.status && test.status !== "completed");
  const pendingImagingStudies = imagingStudies.filter(study => study.status && study.status !== "completed");

  const getLabStatusIcon = (status: string) => {
    switch (status) {
      case "processing":
        return <Activity className="h-4 w-4 animate-spin" />;
      case "completed":
        return <CheckCircle2 className="h-4 w-4" />;
      case "cancelled":
        return <X className="h-4 w-4" />;
      default:
        return <Clock className="h-4 w-4" />;
    }
  };

  const getLabStatusColor = (status: string) => {
    switch (status) {
      case "processing":
        return "#ffc107";
      case "completed":
        return "#A4C086";
      case "cancelled":
        return "#dc3545";
      default:
        return "#4B7486";
    }
  };

  const getImagingStatusIcon = (status: string) => {
    switch (status) {
      case "scheduled":
        return <Clock className="h-4 w-4" />;
      case "in-progress":
        return <Activity className="h-4 w-4 animate-pulse" />;
      case "completed":
        return <CheckCircle2 className="h-4 w-4" />;
      case "cancelled":
        return <X className="h-4 w-4" />;
      default:
        return <Clock className="h-4 w-4" />;
    }
  };

  const getImagingStatusColor = (status: string) => {
    switch (status) {
      case "scheduled":
        return "#4B7486";
      case "in-progress":
        return "#ffc107";
      case "completed":
        return "#A4C086";
      case "cancelled":
        return "#dc3545";
      default:
        return "#4B7486";
    }
  };

  const formatStatusTime = (timeString: string) => {
    const time = new Date(timeString);
    return time.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-2 lg:p-4">
      <div className="w-full max-w-6xl h-[95vh] bg-white rounded-lg shadow-xl flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-4 lg:p-6 border-b bg-[rgba(164,192,134,0.1)]">
          <div className="flex items-center space-x-3">
            <div className="p-2 rounded-lg bg-[#4B7486]/20">
              <Plus className="h-5 w-5 lg:h-6 lg:w-6" style={{ color: '#4B7486' }} />
            </div>
            <div>
              <h2 className="text-lg lg:text-xl font-semibold text-gray-900">
                {editMode ? "Edit Medical Event" : "Add Medical Event"}
              </h2>
              <p className="text-sm text-gray-600">
                {editMode ? "Update visit details, add lab tests, imaging, or medications" : "Record a new visit, diagnosis, or procedure"}
              </p>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <Button onClick={handleSave} className="bg-[#F3C788] hover:bg-[#F3C788]/80 text-black">
              <Save className="h-4 w-4 mr-2" />
              {editMode ? "Update Event" : "Save Event"}
            </Button>
            <Button variant="ghost" size="sm" onClick={onClose}>
              <X className="h-4 w-4 lg:h-5 lg:w-5" />
            </Button>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-hidden">
          <Tabs defaultValue="basic-info" className="h-full flex flex-col">
            <div className="px-4 lg:px-6 border-b">
              <TabsList className="grid w-full grid-cols-4 lg:grid-cols-5 max-w-3xl">
                <TabsTrigger value="basic-info" className="text-xs lg:text-sm">
                  <FileText className="h-3 w-3 lg:h-4 lg:w-4 mr-1 lg:mr-2" />
                  <span className="hidden sm:inline">Basic Info</span>
                </TabsTrigger>
                <TabsTrigger value="lab-tests" className="text-xs lg:text-sm relative">
                  <TestTube className="h-3 w-3 lg:h-4 lg:w-4 mr-1 lg:mr-2" />
                  <span className="hidden sm:inline">Lab Tests</span>
                  {selectedLabCount > 0 && (
                    <Badge 
                      className="absolute -top-1 -right-1 h-4 w-4 p-0 text-xs"
                      style={{ backgroundColor: '#F3C788', color: 'black' }}
                    >
                      {selectedLabCount}
                    </Badge>
                  )}
                </TabsTrigger>
                <TabsTrigger value="imaging" className="text-xs lg:text-sm relative">
                  <Camera className="h-3 w-3 lg:h-4 lg:w-4 mr-1 lg:mr-2" />
                  <span className="hidden sm:inline">Imaging</span>
                  {selectedImagingCount > 0 && (
                    <Badge 
                      className="absolute -top-1 -right-1 h-4 w-4 p-0 text-xs"
                      style={{ backgroundColor: '#F3C788', color: 'black' }}
                    >
                      {selectedImagingCount}
                    </Badge>
                  )}
                </TabsTrigger>
                <TabsTrigger value="medications" className="text-xs lg:text-sm">
                  <Pill className="h-3 w-3 lg:h-4 lg:w-4 mr-1 lg:mr-2" />
                  <span className="hidden sm:inline">Medications</span>
                </TabsTrigger>
                <TabsTrigger value="vitals" className="text-xs lg:text-sm hidden lg:flex">
                  <Activity className="h-4 w-4 mr-2" />
                  Vitals
                </TabsTrigger>
              </TabsList>
            </div>

            <div className="flex-1 overflow-y-auto p-4 lg:p-6">
              {/* Basic Info Tab */}
              <TabsContent value="basic-info" className="mt-0 space-y-4 lg:space-y-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-6">
                  {/* Basic Event Information */}
                  <Card className="bg-white/20 backdrop-blur-sm border border-[#092d13]/20 shadow-lg">
                    <CardHeader className="pb-3">
                      <CardTitle className="text-base lg:text-lg">Event Information</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="event-type" className="text-sm">Event Type *</Label>
                          <Select value={eventType} onValueChange={setEventType}>
                            <SelectTrigger className="mt-1">
                              <SelectValue placeholder="Select event type" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="visit">Clinic Visit</SelectItem>
                              <SelectItem value="emergency">Emergency Visit</SelectItem>
                              <SelectItem value="diagnosis">Diagnosis</SelectItem>
                              <SelectItem value="procedure">Procedure</SelectItem>
                              <SelectItem value="follow-up">Follow-up</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>

                        <div>
                          <Label htmlFor="date" className="text-sm">Date *</Label>
                          <Popover>
                            <PopoverTrigger asChild>
                              <Button
                                variant="outline"
                                className="w-full mt-1 justify-start text-left font-normal"
                              >
                                <CalendarIcon className="mr-2 h-4 w-4" />
                                {selectedDate ? formatDate(selectedDate) : "Pick a date"}
                              </Button>
                            </PopoverTrigger>
                            <PopoverContent className="w-auto p-0">
                              <Calendar
                                mode="single"
                                selected={selectedDate}
                                onSelect={(date) => date && setSelectedDate(date)}
                                initialFocus
                              />
                            </PopoverContent>
                          </Popover>
                        </div>
                      </div>

                      <div>
                        <Label htmlFor="title" className="text-sm">Title *</Label>
                        <Input
                          id="title"
                          value={title}
                          onChange={(e) => setTitle(e.target.value)}
                          placeholder="Brief description of the event"
                          className="mt-1"
                        />
                      </div>

                      <div>
                        <Label htmlFor="description" className="text-sm">Description</Label>
                        <Textarea
                          id="description"
                          value={description}
                          onChange={(e) => setDescription(e.target.value)}
                          placeholder="Detailed description of the visit or event"
                          rows={3}
                          className="mt-1"
                        />
                      </div>

                      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="doctor" className="text-sm">Doctor</Label>
                          <Input
                            id="doctor"
                            value={doctor}
                            onChange={(e) => setDoctor(e.target.value)}
                            placeholder="Attending physician"
                            className="mt-1"
                          />
                        </div>

                        <div>
                          <Label htmlFor="location" className="text-sm">Location</Label>
                          <Input
                            id="location"
                            value={location}
                            onChange={(e) => setLocation(e.target.value)}
                            placeholder="Clinic, room, or department"
                            className="mt-1"
                          />
                        </div>
                      </div>

                      <div>
                        <Label htmlFor="hospital" className="text-sm">Hospital/Facility</Label>
                        <Input
                          id="hospital"
                          value={hospital}
                          onChange={(e) => setHospital(e.target.value)}
                          placeholder="RAK Medical Hospital"
                          className="mt-1"
                        />
                      </div>
                    </CardContent>
                  </Card>

                  {/* Diagnosis Information */}
                  <Card className="bg-white/20 backdrop-blur-sm border border-[#092d13]/20 shadow-lg">
                    <CardHeader className="pb-3">
                      <CardTitle className="text-base lg:text-lg">Diagnosis & Follow-up</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div>
                        <Label htmlFor="primary-diagnosis" className="text-sm">Primary Diagnosis</Label>
                        <Input
                          id="primary-diagnosis"
                          value={primaryDiagnosis}
                          onChange={(e) => setPrimaryDiagnosis(e.target.value)}
                          placeholder="Primary diagnosis or chief complaint"
                          className="mt-1"
                        />
                      </div>

                      <div>
                        <Label htmlFor="icd-code" className="text-sm">ICD-10 Code</Label>
                        <Input
                          id="icd-code"
                          value={icdCode}
                          onChange={(e) => setIcdCode(e.target.value)}
                          placeholder="ICD-10 diagnosis code"
                          className="mt-1"
                        />
                      </div>

                      <div>
                        <Label htmlFor="clinical-notes" className="text-sm">Clinical Notes</Label>
                        <Textarea
                          id="clinical-notes"
                          value={clinicalNotes}
                          onChange={(e) => setClinicalNotes(e.target.value)}
                          placeholder="Clinical observations, assessment, and plan"
                          rows={4}
                          className="mt-1"
                        />
                      </div>

                      <div>
                        <Label htmlFor="follow-up" className="text-sm">Follow-up Instructions</Label>
                        <Textarea
                          id="follow-up"
                          value={followUpInstructions}
                          onChange={(e) => setFollowUpInstructions(e.target.value)}
                          placeholder="Follow-up care instructions for patient"
                          rows={3}
                          className="mt-1"
                        />
                      </div>

                      <div>
                        <Label htmlFor="next-appointment" className="text-sm">Next Appointment</Label>
                        <Popover>
                          <PopoverTrigger asChild>
                            <Button
                              variant="outline"
                              className="w-full mt-1 justify-start text-left font-normal"
                            >
                              <CalendarIcon className="mr-2 h-4 w-4" />
                              {nextAppointmentDate ? formatDate(nextAppointmentDate) : "Schedule next appointment"}
                            </Button>
                          </PopoverTrigger>
                          <PopoverContent className="w-auto p-0">
                            <Calendar
                              mode="single"
                              selected={nextAppointmentDate}
                              onSelect={setNextAppointmentDate}
                              initialFocus
                            />
                          </PopoverContent>
                        </Popover>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>

              {/* Lab Tests Tab */}
              <TabsContent value="lab-tests" className="mt-0 space-y-4 lg:space-y-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-6">
                  {/* Available Tests */}
                  <Card className="bg-white/20 backdrop-blur-sm border border-[#092d13]/20 shadow-lg">
                    <CardHeader className="pb-3">
                      <CardTitle className="text-base lg:text-lg">Available Lab Tests</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      {labTests.filter(test => !test.status).map((test) => (
                        <div key={test.id} className={`p-3 rounded-lg border transition-colors ${
                          test.selected ? 'border-[#A4C086] bg-[#A4C086]/10' : 'border-gray-200 hover:border-[#4B7486]'
                        }`}>
                          <div className="flex items-start justify-between mb-2">
                            <div className="flex items-start space-x-3">
                              <Checkbox
                                checked={test.selected}
                                onCheckedChange={(checked) => 
                                  updateLabTest(test.id, 'selected', checked)
                                }
                              />
                              <div className="flex-1">
                                <h4 className="font-medium text-gray-900">{test.name}</h4>
                                <p className="text-xs text-gray-600 mb-2">{test.description}</p>
                                <Badge variant="outline" className="text-xs">
                                  {test.category}
                                </Badge>
                              </div>
                            </div>
                          </div>
                          {test.selected && (
                            <div className="mt-2 space-y-2">
                              <Label htmlFor={`reason-${test.id}`} className="text-xs">Clinical Indication (Required)</Label>
                              <Textarea
                                id={`reason-${test.id}`}
                                placeholder="Enter clinical indication for this test..."
                                value={test.reason}
                                onChange={(e) => updateLabTest(test.id, 'reason', e.target.value)}
                                rows={2}
                                className="text-sm"
                              />
                            </div>
                          )}
                        </div>
                      ))}
                    </CardContent>
                  </Card>

                  {/* Order Status & Summary */}
                  <div className="space-y-4">
                    {/* Selected Tests Summary */}
                    <Card className="bg-white/20 backdrop-blur-sm border border-[#092d13]/20 shadow-lg">
                      <CardHeader className="pb-3">
                        <div className="flex items-center justify-between">
                          <CardTitle className="text-base lg:text-lg">Selected Tests</CardTitle>
                          <Badge 
                            variant="outline"
                            style={{ 
                              backgroundColor: '#F3C788' + "20",
                              color: '#F3C788',
                              borderColor: '#F3C788'
                            }}
                          >
                            {selectedLabCount} selected
                          </Badge>
                        </div>
                      </CardHeader>
                      <CardContent>
                        {selectedLabCount > 0 ? (
                          <div className="space-y-3">
                            {labTests.filter(test => test.selected).map((test) => (
                              <div key={test.id} className="flex items-center justify-between p-2 bg-[#A4C086]/10 rounded border border-[#A4C086]/30">
                                <div className="flex items-center space-x-2">
                                  <TestTube className="h-4 w-4" style={{ color: '#4B7486' }} />
                                  <span className="text-sm font-medium">{test.name}</span>
                                </div>
                              </div>
                            ))}
                            <div className="text-xs text-gray-600 mt-3 p-2 bg-blue-50 rounded border border-blue-200">
                              <div className="flex items-center space-x-1">
                                <CheckCircle2 className="h-3 w-3 text-blue-600" />
                                <span>Lab requests will be sent automatically when the event is saved.</span>
                              </div>
                            </div>
                          </div>
                        ) : (
                          <p className="text-sm text-gray-600 text-center py-4">
                            No tests selected. Select tests from the left panel to add them here.
                          </p>
                        )}
                      </CardContent>
                    </Card>

                    {/* Pending Lab Tests */}
                    {pendingLabTests.length > 0 && (
                      <Card className="bg-white/20 backdrop-blur-sm border border-[#092d13]/20 shadow-lg">
                        <CardHeader className="pb-3">
                          <CardTitle className="text-base lg:text-lg">Current Lab Orders</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-3">
                          {pendingLabTests.map((test) => (
                            <div key={test.id} className="p-3 rounded-lg border border-gray-200 bg-gray-50">
                              <div className="flex items-center justify-between mb-2">
                                <div className="flex items-center space-x-2">
                                  <div className="flex items-center space-x-2">
                                    <div style={{ color: getLabStatusColor(test.status || "pending") }}>
                                      {getLabStatusIcon(test.status || "pending")}
                                    </div>
                                    <span className="text-sm font-medium">{test.name}</span>
                                  </div>
                                </div>
                                <Badge 
                                  variant="outline"
                                  style={{ 
                                    backgroundColor: getLabStatusColor(test.status || "pending") + "20",
                                    color: getLabStatusColor(test.status || "pending"),
                                    borderColor: getLabStatusColor(test.status || "pending")
                                  }}
                                >
                                  {test.status || "Pending"}
                                </Badge>
                              </div>
                              
                              <div className="text-xs text-gray-600 space-y-1">
                                {test.orderTime && (
                                  <div>
                                    <span className="font-medium">Ordered:</span> {formatStatusTime(test.orderTime)}
                                  </div>
                                )}
                                {test.estimatedTime && (
                                  <div>
                                    <span className="font-medium">Expected:</span> {test.estimatedTime}
                                  </div>
                                )}
                                {test.reason && (
                                  <div>
                                    <span className="font-medium">Indication:</span> {test.reason}
                                  </div>
                                )}
                              </div>
                            </div>
                          ))}
                        </CardContent>
                      </Card>
                    )}
                  </div>
                </div>
              </TabsContent>

              {/* Imaging Tab */}
              <TabsContent value="imaging" className="mt-0 space-y-4 lg:space-y-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-6">
                  {/* Available Imaging Studies */}
                  <Card className="bg-white/20 backdrop-blur-sm border border-[#092d13]/20 shadow-lg">
                    <CardHeader className="pb-3">
                      <CardTitle className="text-base lg:text-lg">Available Imaging Studies</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      {imagingStudies.filter(study => !study.status).map((study) => (
                        <div key={study.id} className={`p-3 rounded-lg border transition-colors ${
                          study.selected ? 'border-[#A4C086] bg-[#A4C086]/10' : 'border-gray-200 hover:border-[#4B7486]'
                        }`}>
                          <div className="flex items-start justify-between mb-2">
                            <div className="flex items-start space-x-3">
                              <Checkbox
                                checked={study.selected}
                                onCheckedChange={(checked) => 
                                  updateImagingStudy(study.id, 'selected', checked)
                                }
                              />
                              <div className="flex-1">
                                <div className="flex items-center space-x-2 mb-1">
                                  {getImagingIcon(study.type)}
                                  <h4 className="font-medium text-gray-900">{study.name}</h4>
                                </div>
                                <p className="text-xs text-gray-600 mb-2">{study.description}</p>
                                <div className="flex items-center space-x-2">
                                  <Badge variant="outline" className="text-xs">
                                    {study.type}
                                  </Badge>
                                  <Badge variant="secondary" className="text-xs">
                                    {study.bodyPart}
                                  </Badge>
                                </div>
                              </div>
                            </div>
                          </div>
                          {study.selected && (
                            <div className="mt-2 space-y-2">
                              <Label htmlFor={`indication-${study.id}`} className="text-xs">Clinical Indication (Required)</Label>
                              <Textarea
                                id={`indication-${study.id}`}
                                placeholder="Enter clinical indication for this imaging study..."
                                value={study.clinicalIndication}
                                onChange={(e) => updateImagingStudy(study.id, 'clinicalIndication', e.target.value)}
                                rows={2}
                                className="text-sm"
                              />
                            </div>
                          )}
                        </div>
                      ))}
                    </CardContent>
                  </Card>

                  {/* Imaging Order Status & Summary */}
                  <div className="space-y-4">
                    {/* Selected Studies Summary */}
                    <Card className="bg-white/20 backdrop-blur-sm border border-[#092d13]/20 shadow-lg">
                      <CardHeader className="pb-3">
                        <div className="flex items-center justify-between">
                          <CardTitle className="text-base lg:text-lg">Selected Studies</CardTitle>
                          <Badge 
                            variant="outline"
                            style={{ 
                              backgroundColor: '#F3C788' + "20",
                              color: '#F3C788',
                              borderColor: '#F3C788'
                            }}
                          >
                            {selectedImagingCount} selected
                          </Badge>
                        </div>
                      </CardHeader>
                      <CardContent>
                        {selectedImagingCount > 0 ? (
                          <div className="space-y-3">
                            {imagingStudies.filter(study => study.selected).map((study) => (
                              <div key={study.id} className="flex items-center justify-between p-2 bg-[#A4C086]/10 rounded border border-[#A4C086]/30">
                                <div className="flex items-center space-x-2">
                                  <Camera className="h-4 w-4" style={{ color: '#4B7486' }} />
                                  <span className="text-sm font-medium">{study.name}</span>
                                </div>
                              </div>
                            ))}
                            <div className="text-xs text-gray-600 mt-3 p-2 bg-blue-50 rounded border border-blue-200">
                              <div className="flex items-center space-x-1">
                                <CheckCircle2 className="h-3 w-3 text-blue-600" />
                                <span>Imaging requests will be sent automatically when the event is saved.</span>
                              </div>
                            </div>
                          </div>
                        ) : (
                          <p className="text-sm text-gray-600 text-center py-4">
                            No studies selected. Select studies from the left panel to add them here.
                          </p>
                        )}
                      </CardContent>
                    </Card>

                    {/* Pending Imaging Studies */}
                    {pendingImagingStudies.length > 0 && (
                      <Card className="bg-white/20 backdrop-blur-sm border border-[#092d13]/20 shadow-lg">
                        <CardHeader className="pb-3">
                          <CardTitle className="text-base lg:text-lg">Current Imaging Orders</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-3">
                          {pendingImagingStudies.map((study) => (
                            <div key={study.id} className="p-3 rounded-lg border border-gray-200 bg-gray-50">
                              <div className="flex items-center justify-between mb-2">
                                <div className="flex items-center space-x-2">
                                  <div className="flex items-center space-x-2">
                                    <div style={{ color: getImagingStatusColor(study.status || "pending") }}>
                                      {getImagingStatusIcon(study.status || "pending")}
                                    </div>
                                    <span className="text-sm font-medium">{study.name}</span>
                                  </div>
                                </div>
                                <Badge 
                                  variant="outline"
                                  style={{ 
                                    backgroundColor: getImagingStatusColor(study.status || "pending") + "20",
                                    color: getImagingStatusColor(study.status || "pending"),
                                    borderColor: getImagingStatusColor(study.status || "pending")
                                  }}
                                >
                                  {study.status || "Pending"}
                                </Badge>
                              </div>
                              
                              <div className="text-xs text-gray-600 space-y-1">
                                {study.orderTime && (
                                  <div>
                                    <span className="font-medium">Ordered:</span> {formatStatusTime(study.orderTime)}
                                  </div>
                                )}
                                {study.scheduledTime && (
                                  <div>
                                    <span className="font-medium">Scheduled:</span> {formatStatusTime(study.scheduledTime)}
                                  </div>
                                )}
                                {study.clinicalIndication && (
                                  <div>
                                    <span className="font-medium">Indication:</span> {study.clinicalIndication}
                                  </div>
                                )}
                              </div>
                            </div>
                          ))}
                        </CardContent>
                      </Card>
                    )}
                  </div>
                </div>
              </TabsContent>

              {/* Medications Tab */}
              <TabsContent value="medications" className="mt-0 space-y-4 lg:space-y-6">
                <Card className="bg-white/20 backdrop-blur-sm border border-[#092d13]/20 shadow-lg">
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-base lg:text-lg">Medications</CardTitle>
                      <Button onClick={addMedication} size="sm" className="bg-[#F3C788] hover:bg-[#F3C788]/80 text-black">
                        <Plus className="h-4 w-4 mr-2" />
                        Add Medication
                      </Button>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {medications.length === 0 ? (
                      <div className="text-center py-8 text-gray-500">
                        <Pill className="h-12 w-12 mx-auto mb-4 opacity-50" />
                        <p>No medications added yet</p>
                        <p className="text-sm">Click `Add Medication`` to start prescribing</p>
                      </div>
                    ) : (
                      medications.map((medication) => (
                        <div key={medication.id} className="p-4 rounded-lg border border-gray-200 bg-white/50">
                          <div className="flex items-center justify-between mb-3">
                            <div className="flex items-center space-x-2">
                              <Pill className="h-4 w-4" style={{ color: '#4B7486' }} />
                              <span className="font-medium text-sm">Medication {medications.indexOf(medication) + 1}</span>
                            </div>
                            <Button 
                              variant="ghost" 
                              size="sm" 
                              onClick={() => removeMedication(medication.id)}
                              className="text-red-600 hover:text-red-700"
                            >
                              <Minus className="h-4 w-4" />
                            </Button>
                          </div>
                          
                          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                            <div>
                              <Label htmlFor={`med-name-${medication.id}`} className="text-xs">Medication Name *</Label>
                              <Input
                                id={`med-name-${medication.id}`}
                                value={medication.name}
                                onChange={(e) => updateMedication(medication.id, 'name', e.target.value)}
                                placeholder="Enter medication name"
                                className="mt-1 text-sm"
                              />
                            </div>
                            
                            <div>
                              <Label htmlFor={`med-dosage-${medication.id}`} className="text-xs">Dosage *</Label>
                              <Input
                                id={`med-dosage-${medication.id}`}
                                value={medication.dosage}
                                onChange={(e) => updateMedication(medication.id, 'dosage', e.target.value)}
                                placeholder="e.g., 500mg"
                                className="mt-1 text-sm"
                              />
                            </div>
                            
                            <div>
                              <Label htmlFor={`med-frequency-${medication.id}`} className="text-xs">Frequency *</Label>
                              <Input
                                id={`med-frequency-${medication.id}`}
                                value={medication.frequency}
                                onChange={(e) => updateMedication(medication.id, 'frequency', e.target.value)}
                                placeholder="e.g., Twice daily"
                                className="mt-1 text-sm"
                              />
                            </div>
                            
                            <div>
                              <Label htmlFor={`med-duration-${medication.id}`} className="text-xs">Duration</Label>
                              <Input
                                id={`med-duration-${medication.id}`}
                                value={medication.duration}
                                onChange={(e) => updateMedication(medication.id, 'duration', e.target.value)}
                                placeholder="e.g., 7 days"
                                className="mt-1 text-sm"
                              />
                            </div>
                          </div>
                          
                          <div className="mt-4">
                            <Label htmlFor={`med-instructions-${medication.id}`} className="text-xs">Instructions</Label>
                            <Textarea
                              id={`med-instructions-${medication.id}`}
                              value={medication.instructions}
                              onChange={(e) => updateMedication(medication.id, 'instructions', e.target.value)}
                              placeholder="Special instructions for patient"
                              rows={2}
                              className="mt-1 text-sm"
                            />
                          </div>
                        </div>
                      ))
                    )}
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Vitals Tab */}
              <TabsContent value="vitals" className="mt-0 space-y-4 lg:space-y-6">
                <Card className="bg-white/20 backdrop-blur-sm border border-[#092d13]/20 shadow-lg">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-base lg:text-lg">Vital Signs</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="blood-pressure" className="text-sm">Blood Pressure</Label>
                        <Input
                          id="blood-pressure"
                          value={vitalSigns.bloodPressure}
                          onChange={(e) => updateVitalSigns('bloodPressure', e.target.value)}
                          placeholder="e.g., 120/80 mmHg"
                          className="mt-1"
                        />
                      </div>
                      
                      <div>
                        <Label htmlFor="heart-rate" className="text-sm">Heart Rate</Label>
                        <Input
                          id="heart-rate"
                          value={vitalSigns.heartRate}
                          onChange={(e) => updateVitalSigns('heartRate', e.target.value)}
                          placeholder="e.g., 72 bpm"
                          className="mt-1"
                        />
                      </div>
                      
                      <div>
                        <Label htmlFor="temperature" className="text-sm">Temperature</Label>
                        <Input
                          id="temperature"
                          value={vitalSigns.temperature}
                          onChange={(e) => updateVitalSigns('temperature', e.target.value)}
                          placeholder="e.g., 98.6°F"
                          className="mt-1"
                        />
                      </div>
                      
                      <div>
                        <Label htmlFor="oxygen-saturation" className="text-sm">Oxygen Saturation</Label>
                        <Input
                          id="oxygen-saturation"
                          value={vitalSigns.oxygenSaturation}
                          onChange={(e) => updateVitalSigns('oxygenSaturation', e.target.value)}
                          placeholder="e.g., 98%"
                          className="mt-1"
                        />
                      </div>
                      
                      <div>
                        <Label htmlFor="weight" className="text-sm">Weight</Label>
                        <Input
                          id="weight"
                          value={vitalSigns.weight}
                          onChange={(e) => updateVitalSigns('weight', e.target.value)}
                          placeholder="e.g., 70 kg"
                          className="mt-1"
                        />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </div>
          </Tabs>
        </div>
      </div>
    </div>
  );
}