'use client'

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Badge } from "./ui/badge";
import { Separator } from "./ui/separator";
import { Switch } from "./ui/switch";
import { 
  Pill, 
  Plus, 
  Trash2, 
  Save, 
  User, 
  AlertTriangle, 
  Clock,
  Search,
  FileText,
  Calendar,
  Stethoscope,
  CheckCircle,
  X
} from "lucide-react";
import { toast } from "sonner";

interface Patient {
  id: string;
  name: string;
  age: number;
  gender: string;
  allergies: string[];
  currentMedications: string[];
  conditions: string[];
}

interface Medication {
  id: string;
  name: string;
  dosage: string;
  frequency: string;
  duration: string;
  instructions: string;
  quantity: number;
  refills: number;
  genericAllowed: boolean;
}

interface Prescription {
  patient: Patient | null;
  medications: Medication[];
  diagnosis: string;
  notes: string;
  followUpDate: string;
  urgent: boolean;
}

export function PrescriptionForm() {
  const [isLoading, setIsLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [showPatientSearch, setShowPatientSearch] = useState(false);

  // Mock patients data
  const patients: Patient[] = [
    {
      id: "1",
      name: "Emily Rodriguez",
      age: 34,
      gender: "Female",
      allergies: ["Penicillin", "Sulfa drugs"],
      currentMedications: ["Metformin 500mg", "Lisinopril 10mg"],
      conditions: ["Type 2 Diabetes", "Hypertension"]
    },
    {
      id: "2",
      name: "Michael Chen",
      age: 45,
      gender: "Male",
      allergies: ["Aspirin"],
      currentMedications: ["Amlodipine 5mg"],
      conditions: ["Hypertension"]
    },
    {
      id: "3",
      name: "Sarah Johnson",
      age: 28,
      gender: "Female",
      allergies: [],
      currentMedications: [],
      conditions: []
    }
  ];

  const [prescription, setPrescription] = useState<Prescription>({
    patient: null,
    medications: [],
    diagnosis: "",
    notes: "",
    followUpDate: "",
    urgent: false
  });

  const filteredPatients = patients.filter(patient =>
    patient.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const addMedication = () => {
    const newMedication: Medication = {
      id: Math.random().toString(36).substr(2, 9),
      name: "",
      dosage: "",
      frequency: "",
      duration: "",
      instructions: "",
      quantity: 0,
      refills: 0,
      genericAllowed: true
    };
    
    setPrescription(prev => ({
      ...prev,
      medications: [...prev.medications, newMedication]
    }));
  };

  const removeMedication = (id: string) => {
    setPrescription(prev => ({
      ...prev,
      medications: prev.medications.filter(med => med.id !== id)
    }));
  };

  const updateMedication = (id: string, field: keyof Medication, value: any) => {
    setPrescription(prev => ({
      ...prev,
      medications: prev.medications.map(med =>
        med.id === id ? { ...med, [field]: value } : med
      )
    }));
  };

  const selectPatient = (patient: Patient) => {
    setPrescription(prev => ({ ...prev, patient }));
    setShowPatientSearch(false);
    setSearchTerm("");
  };

  const handleSave = async () => {
    if (!prescription.patient) {
      toast.error("Please select a patient");
      return;
    }

    if (prescription.medications.length === 0) {
      toast.error("Please add at least one medication");
      return;
    }

    // Validate medications
    const invalidMeds = prescription.medications.filter(med => 
      !med.name || !med.dosage || !med.frequency
    );

    if (invalidMeds.length > 0) {
      toast.error("Please complete all required medication fields");
      return;
    }

    setIsLoading(true);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      toast.success(`Prescription saved for ${prescription.patient.name}`);
      
      // Reset form
      setPrescription({
        patient: null,
        medications: [],
        diagnosis: "",
        notes: "",
        followUpDate: "",
        urgent: false
      });
    } catch (error) {
      toast.error("Failed to save prescription");
    } finally {
      setIsLoading(false);
    }
  };

  const commonMedications = [
    "Metformin 500mg",
    "Lisinopril 10mg",
    "Amlodipine 5mg",
    "Atorvastatin 20mg",
    "Omeprazole 20mg",
    "Albuterol Inhaler",
    "Ibuprofen 600mg",
    "Prednisone 10mg"
  ];

  const frequencyOptions = [
    "Once daily",
    "Twice daily", 
    "Three times daily",
    "Four times daily",
    "Every 4 hours",
    "Every 6 hours",
    "Every 8 hours",
    "Every 12 hours",
    "As needed",
    "Before meals",
    "After meals",
    "At bedtime"
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <h2 className="text-xl font-semibold text-gray-900">Prescribe Medication</h2>
          <p className="text-sm text-gray-600">
            Create and manage patient prescriptions with medication details and instructions
          </p>
        </div>
        
        <div className="flex items-center space-x-2">
          {prescription.urgent && (
            <Badge variant="destructive" className="flex items-center space-x-1">
              <AlertTriangle className="h-3 w-3" />
              <span>Urgent</span>
            </Badge>
          )}
          <Badge variant="outline" className="flex items-center space-x-1">
            <FileText className="h-3 w-3" />
            <span>{prescription.medications.length} medications</span>
          </Badge>
        </div>
      </div>

      {/* Patient Selection */}
      <Card className="border-0 shadow-sm">
        <CardHeader className="pb-4">
          <CardTitle className="flex items-center space-x-2">
            <User className="h-5 w-5" style={{ color: '#4B7486' }} />
            <span>Patient Selection</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          {!prescription.patient ? (
            <div className="space-y-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="Search for a patient..."
                  value={searchTerm}
                  onChange={(e) => {
                    setSearchTerm(e.target.value);
                    setShowPatientSearch(true);
                  }}
                  onFocus={() => setShowPatientSearch(true)}
                  className="pl-10"
                />
              </div>
              
              {showPatientSearch && (
                <div className="border border-gray-200 rounded-lg max-h-64 overflow-y-auto">
                  {filteredPatients.length === 0 ? (
                    <div className="p-4 text-center text-gray-500">
                      No patients found
                    </div>
                  ) : (
                    filteredPatients.map((patient) => (
                      <button
                        key={patient.id}
                        className="w-full p-4 text-left hover:bg-gray-50 border-b border-gray-100 last:border-b-0"
                        onClick={() => selectPatient(patient)}
                      >
                        <div className="space-y-1">
                          <div className="flex items-center space-x-2">
                            <h4 className="font-medium text-gray-900">{patient.name}</h4>
                            <Badge variant="outline" className="text-xs">
                              {patient.age}y {patient.gender}
                            </Badge>
                          </div>
                          {patient.conditions.length > 0 && (
                            <p className="text-sm text-gray-600">
                              Conditions: {patient.conditions.join(", ")}
                            </p>
                          )}
                          {patient.allergies.length > 0 && (
                            <p className="text-sm text-red-600">
                              Allergies: {patient.allergies.join(", ")}
                            </p>
                          )}
                        </div>
                      </button>
                    ))
                  )}
                </div>
              )}
            </div>
          ) : (
            <div className="flex items-start justify-between p-4 bg-gray-50 rounded-lg">
              <div className="space-y-2">
                <div className="flex items-center space-x-2">
                  <h3 className="font-semibold text-gray-900">{prescription.patient.name}</h3>
                  <Badge variant="outline" className="text-xs">
                    {prescription.patient.age}y {prescription.patient.gender}
                  </Badge>
                </div>
                
                {prescription.patient.conditions.length > 0 && (
                  <div className="flex items-center space-x-2">
                    <Stethoscope className="h-3 w-3 text-gray-500" />
                    <span className="text-sm text-gray-600">
                      {prescription.patient.conditions.join(", ")}
                    </span>
                  </div>
                )}
                
                {prescription.patient.allergies.length > 0 && (
                  <div className="flex items-center space-x-2">
                    <AlertTriangle className="h-3 w-3 text-red-500" />
                    <span className="text-sm text-red-600">
                      Allergies: {prescription.patient.allergies.join(", ")}
                    </span>
                  </div>
                )}
                
                {prescription.patient.currentMedications.length > 0 && (
                  <div className="flex items-center space-x-2">
                    <Pill className="h-3 w-3 text-blue-500" />
                    <span className="text-sm text-blue-600">
                      Current: {prescription.patient.currentMedications.join(", ")}
                    </span>
                  </div>
                )}
              </div>
              
              <Button
                variant="ghost"
                size="sm"
                onClick={() => {
                  setPrescription(prev => ({ ...prev, patient: null }));
                  setSearchTerm("");
                }}
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Medications */}
      <Card className="border-0 shadow-sm">
        <CardHeader className="pb-4">
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center space-x-2">
              <Pill className="h-5 w-5" style={{ color: '#A4C086' }} />
              <span>Medications</span>
            </CardTitle>
            <Button
              onClick={addMedication}
              size="sm"
              style={{ backgroundColor: '#4B7486' }}
            >
              <Plus className="mr-2 h-4 w-4" />
              Add Medication
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          {prescription.medications.length === 0 ? (
            <div className="text-center py-8">
              <Pill className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">No medications added</h3>
              <p className="text-gray-500 mb-4">Add medications to this prescription</p>
              <Button onClick={addMedication} style={{ backgroundColor: '#4B7486' }}>
                <Plus className="mr-2 h-4 w-4" />
                Add First Medication
              </Button>
            </div>
          ) : (
            <div className="space-y-6">
              {prescription.medications.map((medication, index) => (
                <div key={medication.id} className="p-4 border border-gray-200 rounded-lg space-y-4">
                  <div className="flex items-center justify-between">
                    <h4 className="font-medium text-gray-900">Medication {index + 1}</h4>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => removeMedication(medication.id)}
                      className="text-red-600 hover:text-red-700"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor={`med-name-${medication.id}`}>Medication Name *</Label>
                      <Select
                        value={medication.name}
                        onValueChange={(value) => updateMedication(medication.id, 'name', value)}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select or type medication" />
                        </SelectTrigger>
                        <SelectContent>
                          {commonMedications.map((med) => (
                            <SelectItem key={med} value={med}>
                              {med}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor={`dosage-${medication.id}`}>Dosage *</Label>
                      <Input
                        id={`dosage-${medication.id}`}
                        value={medication.dosage}
                        onChange={(e) => updateMedication(medication.id, 'dosage', e.target.value)}
                        placeholder="e.g., 500mg, 10ml"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor={`frequency-${medication.id}`}>Frequency *</Label>
                      <Select
                        value={medication.frequency}
                        onValueChange={(value) => updateMedication(medication.id, 'frequency', value)}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select frequency" />
                        </SelectTrigger>
                        <SelectContent>
                          {frequencyOptions.map((freq) => (
                            <SelectItem key={freq} value={freq}>
                              {freq}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor={`duration-${medication.id}`}>Duration</Label>
                      <Input
                        id={`duration-${medication.id}`}
                        value={medication.duration}
                        onChange={(e) => updateMedication(medication.id, 'duration', e.target.value)}
                        placeholder="e.g., 7 days, 2 weeks"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor={`quantity-${medication.id}`}>Quantity</Label>
                      <Input
                        id={`quantity-${medication.id}`}
                        type="number"
                        value={medication.quantity || ''}
                        onChange={(e) => updateMedication(medication.id, 'quantity', parseInt(e.target.value) || 0)}
                        placeholder="30"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor={`refills-${medication.id}`}>Refills</Label>
                      <Input
                        id={`refills-${medication.id}`}
                        type="number"
                        value={medication.refills || ''}
                        onChange={(e) => updateMedication(medication.id, 'refills', parseInt(e.target.value) || 0)}
                        placeholder="0"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor={`instructions-${medication.id}`}>Special Instructions</Label>
                    <Textarea
                      id={`instructions-${medication.id}`}
                      value={medication.instructions}
                      onChange={(e) => updateMedication(medication.id, 'instructions', e.target.value)}
                      placeholder="e.g., Take with food, Do not crush"
                      rows={2}
                    />
                  </div>

                  <div className="flex items-center space-x-2">
                    <Switch
                      id={`generic-${medication.id}`}
                      checked={medication.genericAllowed}
                      onCheckedChange={(checked) => updateMedication(medication.id, 'genericAllowed', checked)}
                    />
                    <Label htmlFor={`generic-${medication.id}`} className="text-sm">
                      Generic substitution allowed
                    </Label>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Additional Information */}
      <Card className="border-0 shadow-sm">
        <CardHeader className="pb-4">
          <CardTitle className="flex items-center space-x-2">
            <FileText className="h-5 w-5" style={{ color: '#092D13' }} />
            <span>Additional Information</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="diagnosis">Diagnosis</Label>
            <Input
              id="diagnosis"
              value={prescription.diagnosis}
              onChange={(e) => setPrescription(prev => ({ ...prev, diagnosis: e.target.value }))}
              placeholder="Enter diagnosis or condition"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="notes">Prescription Notes</Label>
            <Textarea
              id="notes"
              value={prescription.notes}
              onChange={(e) => setPrescription(prev => ({ ...prev, notes: e.target.value }))}
              placeholder="Additional notes for pharmacist or patient"
              rows={3}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="followup">Follow-up Date</Label>
              <Input
                id="followup"
                type="date"
                value={prescription.followUpDate}
                onChange={(e) => setPrescription(prev => ({ ...prev, followUpDate: e.target.value }))}
              />
            </div>

            <div className="flex items-center space-x-2 pt-7">
              <Switch
                id="urgent"
                checked={prescription.urgent}
                onCheckedChange={(checked) => setPrescription(prev => ({ ...prev, urgent: checked }))}
              />
              <Label htmlFor="urgent" className="flex items-center space-x-1">
                <AlertTriangle className="h-4 w-4 text-red-500" />
                <span>Mark as urgent</span>
              </Label>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Actions */}
      <Card className="border-0 shadow-sm">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2 text-sm text-gray-600">
              <Clock className="h-4 w-4" />
              <span>Prescription will be sent to pharmacy upon saving</span>
            </div>
            
            <div className="flex space-x-3">
              <Button
                variant="outline"
                onClick={() => {
                  setPrescription({
                    patient: null,
                    medications: [],
                    diagnosis: "",
                    notes: "",
                    followUpDate: "",
                    urgent: false
                  });
                }}
                disabled={isLoading}
              >
                Clear All
              </Button>
              
              <Button
                onClick={handleSave}
                disabled={isLoading || !prescription.patient || prescription.medications.length === 0}
                style={{ backgroundColor: '#4B7486' }}
              >
                <Save className="mr-2 h-4 w-4" />
                {isLoading ? "Saving..." : "Save Prescription"}
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}