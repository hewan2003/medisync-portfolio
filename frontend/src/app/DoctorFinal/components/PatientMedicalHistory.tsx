import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Separator } from "./ui/separator";
import { VisitDetailsModal } from "./VisitDetailsModal";
import { AddMedicalEventModal } from "./AddMedicalEventModal";
import { toast } from "sonner";
import { 
  Calendar,
  User,
  FileText,
  AlertTriangle,
  Plus,
  Clock,
  Stethoscope,
  Activity,
  ChevronRight,
  Eye,
  CheckCircle
} from "lucide-react";

interface MedicalEvent {
  id: string;
  date: string;
  type: "visit" | "diagnosis" | "procedure" | "emergency" | "follow-up";
  title: string;
  description: string;
  doctor: string;
  location: string;
  hospital: string;
  severity?: "low" | "medium" | "high";
}

interface SavedEventData {
  id: string;
  date: string;
  type: string;
  title: string;
  description: string;
  doctor: string;
  location: string;
  hospital: string;
  diagnosis: {
    primary: string;
    secondary?: string[];
    icdCode: string;
    notes: string;
  };
  labTests?: any[];
  imagingStudies?: any[];
  medications?: any[];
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
  const [selectedVisit, setSelectedVisit] = useState<any | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isAddEventModalOpen, setIsAddEventModalOpen] = useState(false);
  const [isEditEventModalOpen, setIsEditEventModalOpen] = useState(false);
  const [editingEvent, setEditingEvent] = useState<any | null>(null);
  const [savedEventsData, setSavedEventsData] = useState<Record<string, SavedEventData>>({});
  const [medicalEvents, setMedicalEvents] = useState<MedicalEvent[]>([
    {
      id: "1",
      date: "2024-01-15T10:30:00",
      type: "visit",
      title: "Routine Diabetes Check-up",
      description: "Regular monitoring of blood glucose levels and medication review. Patient showing good compliance with treatment plan.",
      doctor: "Dr. Sarah Johnson",
      location: "Cardiology Clinic",
      hospital: "RAK Medical Hospital",
      severity: "low"
    },
    {
      id: "2",
      date: "2023-12-10T14:15:00",
      type: "diagnosis",
      title: "Type 2 Diabetes Diagnosis",
      description: "Initial diagnosis following elevated HbA1c levels. Started on Metformin and dietary counseling.",
      doctor: "Dr. Michael Chen",
      location: "Internal Medicine",
      hospital: "Central Medical Center",
      severity: "medium"
    },
    {
      id: "3",
      date: "2023-11-05T09:00:00",
      type: "visit",
      title: "Annual Physical Examination",
      description: "Comprehensive physical exam revealing elevated blood sugar levels. Referred for glucose tolerance test.",
      doctor: "Dr. Sarah Johnson",
      location: "Primary Care",
      hospital: "Community Health Clinic",
      severity: "low"
    },
    {
      id: "4",
      date: "2023-08-22T16:45:00",
      type: "emergency",
      title: "Emergency Room Visit",
      description: "Patient presented with chest pain and shortness of breath. ECG normal, diagnosed with anxiety attack.",
      doctor: "Dr. Emergency Staff",
      location: "Emergency Department",
      hospital: "City General Hospital",
      severity: "high"
    }
  ]);

  // Mock detailed visit data - in real app, this would come from API
  const getVisitDetails = (eventId: string) => {
    // First check if we have saved data for this event
    if (savedEventsData[eventId]) {
      const savedData = savedEventsData[eventId];
      return {
        ...savedData,
        // Convert lab tests and imaging to proper format
        labResults: savedData.labTests?.filter(test => test.selected).map(test => ({
          id: test.id,
          test: test.name,
          value: "Pending",
          unit: "",
          normalRange: "Pending results",
          status: "normal" as const,
          date: savedData.date.split('T')[0]
        })) || [],
        images: savedData.imagingStudies?.filter(study => study.selected).map(study => ({
          id: study.id,
          type: study.type,
          title: study.name,
          bodyPart: study.bodyPart,
          imageUrl: getPlaceholderImage(study.type),
          findings: study.clinicalIndication || "Study ordered - results pending",
          date: savedData.date.split('T')[0],
          radiologist: "Dr. Radiologist"
        })) || []
      };
    }

    const baseEvent = medicalEvents.find(e => e.id === eventId);
    if (!baseEvent) return null;

    // Mock detailed data for original events
    const mockDetails = {
      "1": {
        ...baseEvent,
        diagnosis: {
          primary: "Type 2 Diabetes Mellitus - Well Controlled",
          secondary: ["Mild Hypertension", "Vitamin D Deficiency"],
          icdCode: "E11.9",
          notes: "Patient continues to show excellent glucose control with current medication regimen. HbA1c levels within target range. Blood pressure slightly elevated but managed well with lifestyle modifications."
        },
        labResults: [
          {
            id: "lab1",
            test: "HbA1c",
            value: "6.8",
            unit: "%",
            normalRange: "4.0-5.6%",
            status: "normal" as const,
            date: "2024-01-15"
          },
          {
            id: "lab2",
            test: "Fasting Glucose",
            value: "125",
            unit: "mg/dL",
            normalRange: "70-99 mg/dL",
            status: "high" as const,
            date: "2024-01-15"
          },
          {
            id: "lab3",
            test: "Total Cholesterol",
            value: "180",
            unit: "mg/dL",
            normalRange: "<200 mg/dL",
            status: "normal" as const,
            date: "2024-01-15"
          },
          {
            id: "lab4",
            test: "Creatinine",
            value: "1.0",
            unit: "mg/dL",
            normalRange: "0.6-1.2 mg/dL",
            status: "normal" as const,
            date: "2024-01-15"
          }
        ],
        medications: [
          {
            id: "med1",
            name: "Metformin Extended Release",
            dosage: "1000mg",
            frequency: "Twice daily",
            duration: "Ongoing",
            instructions: "Take with morning and evening meals. Monitor for gastrointestinal side effects."
          },
          {
            id: "med2",
            name: "Lisinopril",
            dosage: "10mg",
            frequency: "Once daily",
            duration: "Ongoing",
            instructions: "Take in the morning. Monitor blood pressure regularly."
          }
        ],
        images: [
          {
            id: "img1",
            type: "CT" as const,
            title: "Chest CT Scan",
            bodyPart: "Chest",
            imageUrl: "https://images.unsplash.com/photo-1587010580103-fd86b8ea14ca?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZWRpY2FsJTIwQ1QlMjBzY2FuJTIwY2hlc3R8ZW58MXx8fHwxNzU1NjA3NDEzfDA&ixlib=rb-4.1.0&q=80&w=1080",
            findings: "No acute cardiopulmonary abnormalities detected. Lungs are clear bilaterally. Heart size within normal limits.",
            date: "2024-01-15",
            radiologist: "Dr. Emily Rodriguez"
          }
        ],
        vitalSigns: {
          bloodPressure: "135/82",
          heartRate: "72 bpm",
          temperature: "98.6°F",
          oxygenSaturation: "98%",
          weight: "175 lbs"
        },
        followUpInstructions: "Continue current medication regimen. Monitor blood glucose levels daily. Return in 3 months for follow-up. Maintain healthy diet and regular exercise routine.",
        nextAppointment: "2024-04-15T10:30:00"
      },
      "2": {
        ...baseEvent,
        diagnosis: {
          primary: "Type 2 Diabetes Mellitus - Newly Diagnosed",
          secondary: ["Prediabetes (Historical)", "Metabolic Syndrome"],
          icdCode: "E11.9",
          notes: "New diagnosis of Type 2 diabetes based on elevated HbA1c (8.2%) and fasting glucose levels. Patient counseled on lifestyle modifications and medication compliance. Initiated on Metformin therapy."
        },
        labResults: [
          {
            id: "lab5",
            test: "HbA1c",
            value: "8.2",
            unit: "%",
            normalRange: "4.0-5.6%",
            status: "high" as const,
            date: "2023-12-10"
          },
          {
            id: "lab6",
            test: "Fasting Glucose",
            value: "165",
            unit: "mg/dL",
            normalRange: "70-99 mg/dL",
            status: "critical" as const,
            date: "2023-12-10"
          },
          {
            id: "lab7",
            test: "C-Peptide",
            value: "2.1",
            unit: "ng/mL",
            normalRange: "0.8-3.1 ng/mL",
            status: "normal" as const,
            date: "2023-12-10"
          }
        ],
        medications: [
          {
            id: "med3",
            name: "Metformin",
            dosage: "500mg",
            frequency: "Twice daily",
            duration: "Ongoing",
            instructions: "Start with 500mg twice daily with meals. May increase dose if well tolerated."
          }
        ],
        images: [
          {
            id: "img2",
            type: "MRI" as const,
            title: "Brain MRI",
            bodyPart: "Brain",
            imageUrl: "https://images.unsplash.com/photo-1693264882139-6a308957c9ae?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZWRpY2FsJTIwTVJJJTIwYnJhaW4lMjBzY2FufGVufDF8fHx8MTc1NTYwNzQwOHww&ixlib=rb-4.1.0&q=80&w=1080",
            findings: "No acute intracranial abnormalities. No evidence of stroke or mass lesion. Age-appropriate changes noted.",
            date: "2023-12-10",
            radiologist: "Dr. Michael Thompson"
          }
        ],
        vitalSigns: {
          bloodPressure: "142/88",
          heartRate: "78 bpm",
          temperature: "98.4°F",
          oxygenSaturation: "97%",
          weight: "182 lbs"
        },
        followUpInstructions: "Begin lifestyle modifications including diet changes and regular exercise. Monitor blood glucose levels twice daily. Return in 2 weeks to assess medication tolerance, then monthly for 3 months.",
        nextAppointment: "2023-12-24T14:00:00"
      },
      "3": {
        ...baseEvent,
        diagnosis: {
          primary: "Elevated Blood Glucose - Prediabetes",
          secondary: ["Overweight", "Family History of Diabetes"],
          icdCode: "R73.09",
          notes: "Routine physical examination reveals elevated fasting glucose and concerning HbA1c levels suggestive of prediabetes. Patient counseled on diabetes prevention strategies."
        },
        labResults: [
          {
            id: "lab8",
            test: "Fasting Glucose",
            value: "118",
            unit: "mg/dL",
            normalRange: "70-99 mg/dL",
            status: "high" as const,
            date: "2023-11-05"
          },
          {
            id: "lab9",
            test: "HbA1c",
            value: "6.1",
            unit: "%",
            normalRange: "4.0-5.6%",
            status: "high" as const,
            date: "2023-11-05"
          }
        ],
        medications: [],
        images: [
          {
            id: "img3",
            type: "X-Ray" as const,
            title: "Chest X-Ray",
            bodyPart: "Chest",
            imageUrl: "https://images.unsplash.com/photo-1748712308129-1d200044113d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZWRpY2FsJTIweHJheSUyMGJvbmVzfGVufDF8fHx8MTc1NTYwNzQxNnww&ixlib=rb-4.1.0&q=80&w=1080",
            findings: "Clear lung fields bilaterally. No acute cardiopulmonary process. Heart and mediastinal silhouettes within normal limits.",
            date: "2023-11-05",
            radiologist: "Dr. Jennifer Adams"
          }
        ],
        vitalSigns: {
          bloodPressure: "128/76",
          heartRate: "68 bpm",
          temperature: "98.2°F",
          oxygenSaturation: "99%",
          weight: "178 lbs"
        },
        followUpInstructions: "Implement lifestyle modifications including weight loss, increased physical activity, and dietary changes. Schedule glucose tolerance test. Return in 3 months for reevaluation.",
        nextAppointment: "2024-02-05T09:00:00"
      },
      "4": {
        ...baseEvent,
        diagnosis: {
          primary: "Anxiety Disorder - Acute Episode",
          secondary: ["Chest Pain - Non-cardiac"],
          icdCode: "F41.9",
          notes: "Patient presented with acute onset chest pain and dyspnea. Cardiac workup including ECG and troponins negative. Symptoms consistent with anxiety/panic attack. Patient responded well to reassurance and anxiolytic medication."
        },
        labResults: [
          {
            id: "lab10",
            test: "Troponin I",
            value: "0.02",
            unit: "ng/mL",
            normalRange: "<0.04 ng/mL",
            status: "normal" as const,
            date: "2023-08-22"
          },
          {
            id: "lab11",
            test: "D-Dimer",
            value: "0.3",
            unit: "µg/mL",
            normalRange: "<0.5 µg/mL",
            status: "normal" as const,
            date: "2023-08-22"
          }
        ],
        medications: [
          {
            id: "med4",
            name: "Lorazepam",
            dosage: "0.5mg",
            frequency: "As needed",
            duration: "3 days",
            instructions: "Take as needed for anxiety. Do not exceed 2 doses per day. Avoid alcohol."
          }
        ],
        images: [],
        vitalSigns: {
          bloodPressure: "150/92",
          heartRate: "105 bpm",
          temperature: "98.8°F",
          oxygenSaturation: "96%",
          weight: "180 lbs"
        },
        followUpInstructions: "Follow up with primary care physician within 1 week. Consider counseling or stress management techniques. Return to ED if symptoms worsen or recur.",
        nextAppointment: "2023-08-29T10:00:00"
      }
    };

    return mockDetails[eventId as keyof typeof mockDetails] || null;
  };

  const getPlaceholderImage = (type: string) => {
    switch (type) {
      case "MRI":
        return "https://images.unsplash.com/photo-1693264882139-6a308957c9ae?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZWRpY2FsJTIwTVJJJTIwYnJhaW4lMjBzY2FufGVufDF8fHx8MTc1NTYwNzQwOHww&ixlib=rb-4.1.0&q=80&w=1080";
      case "CT":
        return "https://images.unsplash.com/photo-1587010580103-fd86b8ea14ca?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZWRpY2FsJTIwQ1QlMjBzY2FuJTIwY2hlc3R8ZW58MXx8fHwxNzU1NjA3NDEzfDA&ixlib=rb-4.1.0&q=80&w=1080";
      case "X-Ray":
        return "https://images.unsplash.com/photo-1748712308129-1d200044113d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZWRpY2FsJTIweHJheSUyMGJvbmVzfGVufDF8fHx8MTc1NTYwNzQxNnww&ixlib=rb-4.1.0&q=80&w=1080";
      default:
        return "https://images.unsplash.com/photo-1733119883210-04f09d5f86df?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZWRpY2FsJTIwbGFib3JhdG9yeSUyMHRlc3QlMjByZXN1bHRzfGVufDF8fHx8MTc1NTYwNzQyMHww&ixlib=rb-4.1.0&q=80&w=1080";
    }
  };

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

  const handleVisitClick = (eventId: string) => {
    const visitDetails = getVisitDetails(eventId);
    if (visitDetails) {
      setSelectedVisit(visitDetails);
      setIsModalOpen(true);
    }
  };

  const handleAddEvent = () => {
    setIsAddEventModalOpen(true);
  };

  const handleEditEvent = (visitData: any) => {
    setEditingEvent(visitData);
    setIsEditEventModalOpen(true);
    setIsModalOpen(false); // Close the details modal
  };

  const handleSaveEvent = (eventData: SavedEventData, isEdit: boolean = false) => {
    // Create new medical event
    const newEvent: MedicalEvent = {
      id: eventData.id,
      date: eventData.date,
      type: eventData.type as any,
      title: eventData.title,
      description: eventData.description,
      doctor: eventData.doctor,
      location: eventData.location,
      hospital: eventData.hospital,
      severity: "low" // Default severity
    };

    // Save the detailed event data
    setSavedEventsData(prev => ({
      ...prev,
      [eventData.id]: eventData
    }));

    if (isEdit) {
      // Update existing event
      setMedicalEvents(medicalEvents.map(event => 
        event.id === eventData.id ? newEvent : event
      ));
    } else {
      // Add to the beginning of the array (most recent first)
      setMedicalEvents([newEvent, ...medicalEvents]);
    }

    // Show success notification
    toast.success(isEdit ? "Medical event updated successfully" : "Medical event added successfully", {
      description: isEdit 
        ? `${eventData.title} has been updated in the patient's medical history.`
        : `${eventData.title} has been recorded in the patient's medical history.`,
      duration: 4000,
      icon: <CheckCircle className="h-4 w-4" style={{ color: '#A4C086' }} />
    });

    // If lab tests or imaging were ordered, show additional notifications
    const selectedLabTests = eventData.labTests?.filter((test: any) => test.selected) || [];
    const selectedImagingStudies = eventData.imagingStudies?.filter((study: any) => study.selected) || [];

    if (selectedLabTests.length > 0) {
      toast.success(`${selectedLabTests.length} lab test(s) ordered`, {
        description: "Lab orders have been sent to the laboratory.",
        duration: 3000
      });
    }

    if (selectedImagingStudies.length > 0) {
      toast.success(`${selectedImagingStudies.length} imaging study(ies) ordered`, {
        description: "Imaging orders have been sent to the radiology department.",
        duration: 3000
      });
    }
  };

  return (
    <div className="space-y-4 lg:space-y-6">
      {/* Timeline */}
      <Card className="bg-white shadow-lg border border-gray-200">
        <CardHeader className="pb-3 lg:pb-4">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <CardTitle className="flex items-center space-x-2">
              <Calendar className="h-4 w-4 lg:h-5 lg:w-5" style={{ color: '#4B7486' }} />
              <span className="text-base lg:text-lg">Medical Timeline</span>
            </CardTitle>
            <Button 
              size="sm" 
              onClick={handleAddEvent}
              className="bg-[#F3C788] hover:bg-[#F3C788]/80 text-black w-full sm:w-auto"
            >
              <Plus className="mr-2 h-4 w-4" />
              Add Event
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4 lg:space-y-6">
            {medicalEvents.map((event, index) => (
              <div key={event.id} className="relative">
                {/* Timeline line */}
                {index < medicalEvents.length - 1 && (
                  <div className="absolute left-6 top-12 w-0.5 h-12 lg:h-16 bg-gray-200" />
                )}
                
                <div 
                  className="flex space-x-3 lg:space-x-4 cursor-pointer hover:bg-gray-50 p-2 -m-2 rounded-lg transition-colors group"
                  onClick={() => handleVisitClick(event.id)}
                >
                  {/* Timeline dot */}
                  <div 
                    className="flex-shrink-0 w-10 h-10 lg:w-12 lg:h-12 rounded-full flex items-center justify-center transition-all group-hover:scale-105"
                    style={{ backgroundColor: getEventTypeColor(event.type) + "20" }}
                  >
                    <div style={{ color: getEventTypeColor(event.type) }}>
                      {getEventTypeIcon(event.type)}
                    </div>
                  </div>
                  
                  {/* Event content */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex-1 pr-2">
                        <div className="flex items-center space-x-2 mb-1">
                          <h4 className="font-semibold text-gray-900 text-sm lg:text-base group-hover:text-[#4B7486] transition-colors">
                            {event.title}
                          </h4>
                          <ChevronRight className="h-4 w-4 text-gray-400 group-hover:text-[#4B7486] transition-colors" />
                        </div>
                        <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-2 text-xs lg:text-sm text-gray-600 mb-2">
                          <span>{formatDate(event.date)}</span>
                          <span className="hidden sm:inline">•</span>
                          <span>{event.doctor}</span>
                          <span className="hidden sm:inline">•</span>
                          <span>{event.location}</span>
                        </div>
                        <div className="flex items-center gap-1 text-xs mb-2">
                          <svg className="h-3 w-3 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                          </svg>
                          <span className="text-blue-600 font-medium">{event.hospital}</span>
                        </div>
                        <p className="text-xs lg:text-sm text-gray-700 line-clamp-2">
                          {event.description}
                        </p>
                      </div>
                      <div className="flex flex-col items-end space-y-2">
                        <Badge 
                          variant="outline"
                          style={{ 
                            backgroundColor: getEventTypeColor(event.type) + "20",
                            color: getEventTypeColor(event.type),
                            borderColor: getEventTypeColor(event.type)
                          }}
                          className="text-xs"
                        >
                          {event.type.charAt(0).toUpperCase() + event.type.slice(1)}
                        </Badge>
                        <Button 
                          variant="ghost" 
                          size="sm" 
                          className="opacity-0 group-hover:opacity-100 transition-opacity text-xs h-auto p-1"
                        >
                          <Eye className="h-3 w-3 mr-1" />
                          View Details
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-6">
        {/* Allergies */}
        <Card className="bg-white shadow-lg border border-gray-200">
          <CardHeader className="pb-3 lg:pb-4">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <CardTitle className="flex items-center space-x-2">
                <AlertTriangle className="h-4 w-4 lg:h-5 lg:w-5" style={{ color: '#dc3545' }} />
                <span className="text-base lg:text-lg">Allergies & Reactions</span>
              </CardTitle>
              <Button 
                size="sm" 
                variant="outline" 
                className="w-full sm:w-auto bg-[#F3C788] hover:bg-[#F3C788]/80 text-black border-[#F3C788]"
                onClick={() => {
                  toast.success("Add Allergy form opened", {
                    description: "This would open a form to add new patient allergies."
                  });
                }}
              >
                <Plus className="mr-2 h-4 w-4" />
                Add Allergy
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-3 lg:space-y-4">
              {allergies.map((allergy) => (
                <div key={allergy.id} className="p-3 lg:p-4 rounded-lg border border-red-200 bg-red-50">
                  <div className="flex items-start justify-between">
                    <div className="flex-1 pr-2">
                      <h4 className="font-semibold text-gray-900 text-sm lg:text-base">{allergy.allergen}</h4>
                      <p className="text-xs lg:text-sm text-gray-700 mt-1">{allergy.reaction}</p>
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
                      className="text-xs"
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
        <Card className="bg-white shadow-lg border border-gray-200">
          <CardHeader className="pb-3 lg:pb-4">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <CardTitle className="flex items-center space-x-2">
                <User className="h-4 w-4 lg:h-5 lg:w-5" style={{ color: '#4B7486' }} />
                <span className="text-base lg:text-lg">Family History</span>
              </CardTitle>
              <Button 
                size="sm" 
                variant="outline" 
                className="w-full sm:w-auto bg-[#F3C788] hover:bg-[#F3C788]/80 text-black border-[#F3C788]"
                onClick={() => {
                  toast.success("Add Family History form opened", {
                    description: "This would open a form to add new family medical history."
                  });
                }}
              >
                <Plus className="mr-2 h-4 w-4" />
                Add History
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-3 lg:space-y-4">
              {familyHistory.map((history) => (
                <div key={history.id} className="p-3 lg:p-4 rounded-lg" style={{ backgroundColor: '#F9F9F9' }}>
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex-1">
                      <h4 className="font-semibold text-gray-900 text-sm lg:text-base">{history.relation}</h4>
                      <p className="text-xs lg:text-sm text-gray-700">{history.condition}</p>
                      {history.ageOfOnset && (
                        <p className="text-xs text-gray-500 mt-1">
                          Age of onset: {history.ageOfOnset} years
                        </p>
                      )}
                    </div>
                  </div>
                  {history.notes && (
                    <p className="text-xs lg:text-sm text-gray-600 mt-2">{history.notes}</p>
                  )}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Visit Details Modal */}
      {selectedVisit && (
        <VisitDetailsModal
          visit={selectedVisit}
          isOpen={isModalOpen}
          onClose={() => {
            setIsModalOpen(false);
            setSelectedVisit(null);
          }}
        />
      )}

      {/* Add Medical Event Modal */}
      <AddMedicalEventModal
        isOpen={isAddEventModalOpen}
        onClose={() => setIsAddEventModalOpen(false)}
        onSave={handleSaveEvent}
        patientId={patientId}
      />
      {/* Modals */}
      {selectedVisit && (
        <VisitDetailsModal
          visit={selectedVisit}
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          onEdit={handleEditEvent}
        />
      )}

      <AddMedicalEventModal
        isOpen={isAddEventModalOpen}
        onClose={() => setIsAddEventModalOpen(false)}
        onSave={(eventData) => handleSaveEvent(eventData, false)}
        patientId={patientId}
      />

      {editingEvent && (
        <AddMedicalEventModal
          isOpen={isEditEventModalOpen}
          onClose={() => {
            setIsEditEventModalOpen(false);
            setEditingEvent(null);
          }}
          onSave={(eventData) => {
            handleSaveEvent(eventData, true);
            setIsEditEventModalOpen(false);
            setEditingEvent(null);
          }}
          patientId={patientId}
          editMode={true}
          initialData={editingEvent}
        />
      )}
    </div>
  );
}