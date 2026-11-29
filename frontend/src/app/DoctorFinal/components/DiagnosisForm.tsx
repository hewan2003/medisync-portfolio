import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Separator } from "./ui/separator";
import { Badge } from "./ui/badge";
import { 
  FileText,
  Upload,
  Save,
  Plus,
  X,
  Calendar,
  User,
  Stethoscope,
  Pill,
  AlertCircle,
  CheckCircle
} from "lucide-react";
import { toast } from "sonner";

interface Patient {
  id: string;
  name: string;
  age: number;
  condition: string;
  lastVisit: string;
}

interface Medication {
  id: string;
  name: string;
  dosage: string;
  frequency: string;
  instructions: string;
}

interface UploadedFile {
  id: string;
  name: string;
  size: string;
  type: string;
}

export function DiagnosisForm() {
  const [selectedPatient, setSelectedPatient] = useState<string>("");
  const [symptoms, setSymptoms] = useState("");
  const [diagnosisSummary, setDiagnosisSummary] = useState("");
  const [medications, setMedications] = useState<Medication[]>([]);
  const [uploadedFiles, setUploadedFiles] = useState<UploadedFile[]>([]);
  const [isSaving, setIsSaving] = useState(false);

  // Mock patient data
  const patients: Patient[] = [
    {
      id: "1",
      name: "Emily Rodriguez",
      age: 34,
      condition: "Type 2 Diabetes",
      lastVisit: "2024-01-15"
    },
    {
      id: "2",
      name: "Michael Chen",
      age: 45,
      condition: "Hypertension",
      lastVisit: "2024-01-14"
    },
    {
      id: "3",
      name: "Sarah Johnson",
      age: 28,
      condition: "Asthma",
      lastVisit: "2024-01-13"
    },
    {
      id: "4",
      name: "David Wilson",
      age: 52,
      condition: "High Cholesterol",
      lastVisit: "2024-01-12"
    },
    {
      id: "5",
      name: "Lisa Anderson",
      age: 38,
      condition: "Anxiety Disorder",
      lastVisit: "2024-01-11"
    }
  ];

  const addMedication = () => {
    const newMedication: Medication = {
      id: Date.now().toString(),
      name: "",
      dosage: "",
      frequency: "",
      instructions: ""
    };
    setMedications([...medications, newMedication]);
  };

  const updateMedication = (id: string, field: keyof Medication, value: string) => {
    setMedications(medications.map(med => 
      med.id === id ? { ...med, [field]: value } : med
    ));
  };

  const removeMedication = (id: string) => {
    setMedications(medications.filter(med => med.id !== id));
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (files) {
      const newFiles: UploadedFile[] = Array.from(files).map(file => ({
        id: Date.now().toString() + Math.random(),
        name: file.name,
        size: (file.size / 1024).toFixed(1) + " KB",
        type: file.type
      }));
      setUploadedFiles([...uploadedFiles, ...newFiles]);
    }
  };

  const removeFile = (id: string) => {
    setUploadedFiles(uploadedFiles.filter(file => file.id !== id));
  };

  const handleSave = async () => {
    if (!selectedPatient) {
      toast.error("Please select a patient");
      return;
    }

    if (!symptoms.trim() || !diagnosisSummary.trim()) {
      toast.error("Please fill in symptoms and diagnosis summary");
      return;
    }

    setIsSaving(true);

    // Simulate API call
    try {
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      toast.success("Diagnosis saved successfully");
      
      // Reset form
      setSelectedPatient("");
      setSymptoms("");
      setDiagnosisSummary("");
      setMedications([]);
      setUploadedFiles([]);
    } catch (error) {
      toast.error("Failed to save diagnosis");
    } finally {
      setIsSaving(false);
    }
  };

  const selectedPatientData = patients.find(p => p.id === selectedPatient);

  const isFormValid = selectedPatient && symptoms.trim() && diagnosisSummary.trim();

  return (
    <div className="max-w-4xl mx-auto space-y-4 lg:space-y-6">
      {/* Header */}
      <Card className="bg-white/20 backdrop-blur-sm border border-[#092d13]/20 shadow-lg">
        <CardHeader className="pb-3 lg:pb-4">
          <CardTitle className="flex items-center space-x-2">
            <FileText className="h-5 w-5 lg:h-6 lg:w-6" style={{ color: '#4B7486' }} />
            <span className="text-lg lg:text-xl">Write Diagnosis & Medical History</span>
          </CardTitle>
          <p className="text-gray-600 mt-2 text-sm lg:text-base">
            Document patient symptoms, diagnosis, and treatment plan
          </p>
        </CardHeader>
      </Card>

      {/* Patient Selection */}
      <Card className="bg-white/20 backdrop-blur-sm border border-[#092d13]/20 shadow-lg">
        <CardHeader className="pb-3 lg:pb-4">
          <CardTitle className="flex items-center space-x-2">
            <User className="h-4 w-4 lg:h-5 lg:w-5" style={{ color: '#4B7486' }} />
            <span className="text-base lg:text-lg">Patient Selection</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="patient-select">Select Patient *</Label>
            <Select value={selectedPatient} onValueChange={setSelectedPatient}>
              <SelectTrigger>
                <SelectValue placeholder="Choose a patient..." />
              </SelectTrigger>
              <SelectContent>
                {patients.map(patient => (
                  <SelectItem key={patient.id} value={patient.id}>
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between w-full">
                      <span className="font-medium">{patient.name}</span>
                      <div className="flex items-center space-x-2 mt-1 sm:mt-0 sm:ml-4">
                        <Badge variant="secondary" className="text-xs">
                          {patient.age}y
                        </Badge>
                        <span className="text-xs text-gray-500">{patient.condition}</span>
                      </div>
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {selectedPatientData && (
            <div className="p-3 rounded-lg" style={{ backgroundColor: '#F9F9F9' }}>
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                <div>
                  <h4 className="font-semibold text-gray-900">{selectedPatientData.name}</h4>
                  <p className="text-sm text-gray-600">
                    {selectedPatientData.age} years old • {selectedPatientData.condition}
                  </p>
                </div>
                <div className="text-left sm:text-right">
                  <div className="flex items-center text-sm text-gray-600">
                    <Calendar className="h-3 w-3 mr-1" />
                    Last visit: {new Date(selectedPatientData.lastVisit).toLocaleDateString()}
                  </div>
                </div>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Symptoms & Diagnosis */}
      <Card className="bg-white/20 backdrop-blur-sm border border-[#092d13]/20 shadow-lg">
        <CardHeader className="pb-3 lg:pb-4">
          <CardTitle className="flex items-center space-x-2">
            <Stethoscope className="h-4 w-4 lg:h-5 lg:w-5" style={{ color: '#A4C086' }} />
            <span className="text-base lg:text-lg">Clinical Assessment</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4 lg:space-y-6">
          <div className="space-y-2">
            <Label htmlFor="symptoms">Patient Symptoms *</Label>
            <Textarea
              id="symptoms"
              placeholder="Describe the patient's presenting symptoms, duration, severity, and any relevant observations..."
              value={symptoms}
              onChange={(e) => setSymptoms(e.target.value)}
              className="min-h-[100px] lg:min-h-[120px] resize-none"
            />
            <p className="text-xs text-gray-500">
              Include onset, duration, triggers, and associated symptoms
            </p>
          </div>

          <div className="space-y-2">
            <Label htmlFor="diagnosis">Diagnosis Summary *</Label>
            <Textarea
              id="diagnosis"
              placeholder="Provide your clinical diagnosis, differential diagnoses, and treatment rationale..."
              value={diagnosisSummary}
              onChange={(e) => setDiagnosisSummary(e.target.value)}
              className="min-h-[100px] lg:min-h-[120px] resize-none"
            />
            <p className="text-xs text-gray-500">
              Include primary diagnosis, ICD codes if applicable, and clinical reasoning
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Medications */}
      <Card className="bg-white/20 backdrop-blur-sm border border-[#092d13]/20 shadow-lg">
        <CardHeader className="pb-3 lg:pb-4">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <CardTitle className="flex items-center space-x-2">
              <Pill className="h-4 w-4 lg:h-5 lg:w-5" style={{ color: '#092D13' }} />
              <span className="text-base lg:text-lg">Medications & Prescriptions</span>
              <Badge variant="secondary" className="ml-2">Optional</Badge>
            </CardTitle>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={addMedication}
              className="w-full sm:w-auto"
            >
              <Plus className="mr-2 h-4 w-4" />
              Add Medication
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          {medications.length === 0 ? (
            <div className="text-center py-6 lg:py-8 text-gray-500">
              <Pill className="h-10 w-10 lg:h-12 lg:w-12 mx-auto mb-3 opacity-30" />
              <p className="text-sm lg:text-base">No medications added yet</p>
              <p className="text-xs lg:text-sm">Click &ldquo;Add Medication&rdquo; to prescribe medications</p>
            </div>
          ) : (
            <div className="space-y-4">
              {medications.map((medication, index) => (
                <div key={medication.id} className="p-3 lg:p-4 border rounded-lg space-y-3">
                  <div className="flex items-center justify-between">
                    <h4 className="font-medium text-gray-900 text-sm lg:text-base">Medication {index + 1}</h4>
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={() => removeMedication(medication.id)}
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  </div>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 lg:gap-4">
                    <div className="space-y-2">
                      <Label className="text-sm">Medication Name</Label>
                      <Input
                        placeholder="e.g., Metformin"
                        value={medication.name}
                        onChange={(e) => updateMedication(medication.id, 'name', e.target.value)}
                        className="text-sm"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label className="text-sm">Dosage</Label>
                      <Input
                        placeholder="e.g., 500mg"
                        value={medication.dosage}
                        onChange={(e) => updateMedication(medication.id, 'dosage', e.target.value)}
                        className="text-sm"
                      />
                    </div>
                    <div className="space-y-2 sm:col-span-2 lg:col-span-1">
                      <Label className="text-sm">Frequency</Label>
                      <Input
                        placeholder="e.g., Twice daily"
                        value={medication.frequency}
                        onChange={(e) => updateMedication(medication.id, 'frequency', e.target.value)}
                        className="text-sm"
                      />
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <Label className="text-sm">Instructions</Label>
                    <Textarea
                      placeholder="Special instructions, precautions, or notes for the patient..."
                      value={medication.instructions}
                      onChange={(e) => updateMedication(medication.id, 'instructions', e.target.value)}
                      className="resize-none text-sm"
                      rows={2}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* File Upload */}
      <Card className="bg-white/20 backdrop-blur-sm border border-[#092d13]/20 shadow-lg">
        <CardHeader className="pb-3 lg:pb-4">
          <CardTitle className="flex items-center space-x-2">
            <Upload className="h-4 w-4 lg:h-5 lg:w-5" style={{ color: '#4B7486' }} />
            <span className="text-base lg:text-lg">Attachments</span>
            <Badge variant="secondary" className="ml-2">Optional</Badge>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 lg:p-6 text-center">
            <Upload className="h-6 w-6 lg:h-8 lg:w-8 mx-auto mb-3 text-gray-400" />
            <p className="text-gray-600 mb-2 text-sm lg:text-base">Drop files here or click to upload</p>
            <p className="text-xs text-gray-500 mb-4">
              Support for lab results, images, reports (PDF, JPG, PNG, DOC)
            </p>
            <input
              type="file"
              multiple
              onChange={handleFileUpload}
              className="hidden"
              id="file-upload"
              accept=".pdf,.jpg,.jpeg,.png,.doc,.docx"
            />
            <Button
              type="button"
              variant="outline"
              onClick={() => document.getElementById('file-upload')?.click()}
              size="sm"
            >
              Choose Files
            </Button>
          </div>

          {uploadedFiles.length > 0 && (
            <div className="space-y-2">
              <h4 className="font-medium text-gray-900 text-sm lg:text-base">Uploaded Files</h4>
              {uploadedFiles.map(file => (
                <div key={file.id} className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex items-center space-x-3 flex-1 min-w-0">
                    <div className="p-2 rounded-lg flex-shrink-0" style={{ backgroundColor: '#A4C086' + "20" }}>
                      <FileText className="h-4 w-4" style={{ color: '#A4C086' }} />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="font-medium text-gray-900 text-sm truncate">{file.name}</p>
                      <p className="text-xs text-gray-500">{file.size}</p>
                    </div>
                  </div>
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => removeFile(file.id)}
                    className="flex-shrink-0"
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Save Section */}
      <Card className="bg-white/20 backdrop-blur-sm border border-[#092d13]/20 shadow-lg">
        <CardContent className="p-4 lg:p-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="flex items-center space-x-2">
              {isFormValid ? (
                <CheckCircle className="h-4 w-4 lg:h-5 lg:w-5 text-green-500" />
              ) : (
                <AlertCircle className="h-4 w-4 lg:h-5 lg:w-5 text-yellow-500" />
              )}
              <span className="text-xs lg:text-sm text-gray-600">
                {isFormValid 
                  ? "Ready to save diagnosis" 
                  : "Please complete required fields to save"
                }
              </span>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-2 lg:gap-3 w-full sm:w-auto">
              <Button
                type="button"
                variant="outline"
                onClick={() => {
                  setSelectedPatient("");
                  setSymptoms("");
                  setDiagnosisSummary("");
                  setMedications([]);
                  setUploadedFiles([]);
                }}
                className="w-full sm:w-auto"
                size="sm"
              >
                Clear Form
              </Button>
              <Button
                type="button"
                disabled={!isFormValid || isSaving}
                onClick={handleSave}
                className="w-full sm:w-auto bg-[#F3C788] hover:bg-[#F3C788]/80 text-black"
                size="sm"
              >
                <Save className="mr-2 h-4 w-4" />
                {isSaving ? "Saving..." : "Save Diagnosis"}
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}