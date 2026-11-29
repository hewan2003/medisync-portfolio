import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Badge } from "./ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { 
  Search, 
  Filter, 
  FileText, 
  User,
  SortAsc,
  SortDesc,
  Building2,
  Home,
  Bed,
  MapPin
} from "lucide-react";
import { toast } from "sonner";

interface Patient {
  id: string;
  name: string;
  age: number;
  condition: string;
  avatar?: string;
  gender: "male" | "female";
  patientType: "inpatient" | "outpatient";
  ward?: string;
  roomNumber?: string;
  admissionDate?: string;
}

interface PatientRecordsProps {
  patients?: Patient[];
  onViewPatient?: (patientId: string) => void;
}

export default function PatientRecords({ 
  patients = [
    {
      id: "1",
      name: "Emily Rodriguez",
      age: 34,
      condition: "Type 2 Diabetes",
      gender: "female",
      patientType: "inpatient",
      ward: "Endocrinology Ward",
      roomNumber: "E204",
      admissionDate: "2024-01-10"
    },
    {
      id: "2", 
      name: "Michael Chen",
      age: 67,
      condition: "Hypertension",
      gender: "male",
      patientType: "inpatient",
      ward: "Cardiology Ward",
      roomNumber: "C101",
      admissionDate: "2024-01-08"
    },
    {
      id: "3",
      name: "Sarah Johnson",
      age: 45,
      condition: "Heart Disease",
      gender: "female", 
      patientType: "outpatient",
      ward: "Cardiology Clinic"
    },
    {
      id: "4",
      name: "David Wilson",
      age: 52,
      condition: "Type 1 Diabetes",
      gender: "male",
      patientType: "outpatient",
      ward: "Endocrinology Clinic"
    },
    {
      id: "5",
      name: "Lisa Anderson",
      age: 28,
      condition: "Gestational Diabetes",
      gender: "female",
      patientType: "inpatient",
      ward: "Maternity Ward",
      roomNumber: "M305",
      admissionDate: "2024-01-12"
    },
    {
      id: "6",
      name: "Robert Taylor",
      age: 39,
      condition: "Pre-diabetes",
      gender: "male",
      patientType: "outpatient",
      ward: "General Medicine Clinic"
    },
    {
      id: "7",
      name: "Jennifer Martinez",
      age: 31,
      condition: "Chronic Kidney Disease",
      gender: "female",
      patientType: "inpatient",
      ward: "Nephrology Ward",
      roomNumber: "N202",
      admissionDate: "2024-01-05"
    },
    {
      id: "8",
      name: "Thomas Brown",
      age: 58,
      condition: "COPD",
      gender: "male",
      patientType: "inpatient",
      ward: "Pulmonology Ward",
      roomNumber: "P108",
      admissionDate: "2024-01-07"
    },
    {
      id: "9",
      name: "Amanda Davis",
      age: 42,
      condition: "Migraine",
      gender: "female",
      patientType: "outpatient",
      ward: "Neurology Clinic"
    },
    {
      id: "10",
      name: "James Wilson",
      age: 35,
      condition: "Pneumonia",
      gender: "male",
      patientType: "inpatient",
      ward: "Internal Medicine Ward",
      roomNumber: "IM401",
      admissionDate: "2024-01-11"
    }
  ],
  onViewPatient
}: PatientRecordsProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [conditionFilter, setConditionFilter] = useState("all");
  const [wardFilter, setWardFilter] = useState("all");
  const [sortBy, setSortBy] = useState("name");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc");

  const getPatientTypeColor = (type: string) => {
    switch (type) {
      case "inpatient":
        return "#092D13";
      case "outpatient":
        return "#4B7486";
      default:
        return "#4B7486";
    }
  };

  const getPatientTypeIcon = (type: string) => {
    switch (type) {
      case "inpatient":
        return <Bed className="h-3 w-3" />;
      case "outpatient":
        return <Home className="h-3 w-3" />;
      default:
        return <User className="h-3 w-3" />;
    }
  };

  const calculateDaysAdmitted = (admissionDate?: string) => {
    if (!admissionDate) return 0;
    const admission = new Date(admissionDate);
    const now = new Date();
    const diffTime = Math.abs(now.getTime() - admission.getTime());
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  };

  // Filter and sort patients
  const filteredPatients = patients
    .filter(patient => {
      const matchesSearch = patient.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           patient.condition.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           (patient.ward && patient.ward.toLowerCase().includes(searchTerm.toLowerCase())) ||
                           (patient.roomNumber && patient.roomNumber.toLowerCase().includes(searchTerm.toLowerCase()));
      
      const matchesCondition = conditionFilter === "all" || 
                              patient.condition.toLowerCase().includes(conditionFilter.toLowerCase());
      
      // Updated ward filter logic
      let matchesWard = true;
      if (wardFilter === "inpatient") {
        matchesWard = patient.patientType === "inpatient";
      } else if (wardFilter === "outpatient") {
        matchesWard = patient.patientType === "outpatient";
      }
      // "all" shows all patients regardless of type
      
      return matchesSearch && matchesCondition && matchesWard;
    })
    .sort((a, b) => {
      let compareValue = 0;
      switch (sortBy) {
        case "name":
          compareValue = a.name.localeCompare(b.name);
          break;
        case "age":
          compareValue = a.age - b.age;
          break;
        case "patientType":
          compareValue = a.patientType.localeCompare(b.patientType);
          break;
        case "ward":
          compareValue = (a.ward || "").localeCompare(b.ward || "");
          break;
        default:
          compareValue = 0;
      }
      return sortOrder === "asc" ? compareValue : -compareValue;
    });

  const uniqueConditions = [...new Set(patients.map(p => p.condition))];
  const inpatientCount = filteredPatients.filter(p => p.patientType === "inpatient").length;
  const outpatientCount = filteredPatients.filter(p => p.patientType === "outpatient").length;

  return (
    <div className="space-y-4 lg:space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-xl lg:text-2xl font-semibold text-gray-900">Patient Records</h1>
          <p className="text-sm lg:text-base text-gray-600">Manage and review patient information</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Badge variant="secondary" style={{ backgroundColor: '#A4C086', color: 'white' }}>
            {filteredPatients.length} total
          </Badge>
          <Badge variant="secondary" style={{ backgroundColor: '#092D13', color: 'white' }}>
            <Bed className="h-3 w-3 mr-1" />
            {inpatientCount} inpatient
          </Badge>
          <Badge variant="secondary" style={{ backgroundColor: '#4B7486', color: 'white' }}>
            <Home className="h-3 w-3 mr-1" />
            {outpatientCount} outpatient
          </Badge>
        </div>
      </div>

      {/* Search and Filters */}
      <Card className="bg-white/20 backdrop-blur-sm border border-[#092d13]/20 shadow-lg">
        <CardContent className="p-4 lg:p-6">
          <div className="space-y-4">
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <Input
                placeholder="Search by name, condition, ward, or room number..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>

            {/* Filters */}
            <div className="grid grid-cols-2 lg:grid-cols-5 gap-3">
              <Select value={wardFilter} onValueChange={setWardFilter}>
                <SelectTrigger>
                  <SelectValue placeholder="All Wards" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">
                    <div className="flex items-center space-x-2">
                      <Building2 className="h-3 w-3" />
                      <span>All Wards</span>
                    </div>
                  </SelectItem>
                  <SelectItem value="inpatient">
                    <div className="flex items-center space-x-2">
                      <Bed className="h-3 w-3" />
                      <span>Inpatient</span>
                    </div>
                  </SelectItem>
                  <SelectItem value="outpatient">
                    <div className="flex items-center space-x-2">
                      <Home className="h-3 w-3" />
                      <span>Outpatient</span>
                    </div>
                  </SelectItem>
                </SelectContent>
              </Select>

              <Select value={conditionFilter} onValueChange={setConditionFilter}>
                <SelectTrigger>
                  <SelectValue placeholder="Condition" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Conditions</SelectItem>
                  {uniqueConditions.map(condition => (
                    <SelectItem key={condition} value={condition.toLowerCase()}>
                      {condition}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger>
                  <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="name">Name</SelectItem>
                  <SelectItem value="age">Age</SelectItem>
                  <SelectItem value="patientType">Patient Type</SelectItem>
                  <SelectItem value="ward">Ward</SelectItem>
                </SelectContent>
              </Select>

              <Button
                variant="outline"
                size="sm"
                onClick={() => setSortOrder(sortOrder === "asc" ? "desc" : "asc")}
                className="w-full"
              >
                {sortOrder === "asc" ? <SortAsc className="h-4 w-4" /> : <SortDesc className="h-4 w-4" />}
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Patient Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-4 lg:gap-6">
        {filteredPatients.map((patient) => (
          <Card key={patient.id} className="bg-white/20 backdrop-blur-sm border border-[#092d13]/20 shadow-lg hover:shadow-xl transition-shadow">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center space-x-3">
                  <Avatar className="h-10 w-10 lg:h-12 lg:w-12">
                    <AvatarImage src={patient.avatar} alt={patient.name} />
                    <AvatarFallback style={{ backgroundColor: '#4B7486', color: 'white' }}>
                      {patient.name.split(' ').map(n => n[0]).join('')}
                    </AvatarFallback>
                  </Avatar>
                  <div className="min-w-0 flex-1">
                    <h3 className="font-semibold text-gray-900 text-sm lg:text-base truncate">{patient.name}</h3>
                    <div className="flex items-center space-x-2 text-xs lg:text-sm text-gray-600">
                      <User className="h-3 w-3" />
                      <span>{patient.age}y • {patient.gender}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Patient Type and Ward Info */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Badge 
                    variant="outline"
                    style={{ 
                      backgroundColor: getPatientTypeColor(patient.patientType) + "20",
                      color: getPatientTypeColor(patient.patientType),
                      borderColor: getPatientTypeColor(patient.patientType)
                    }}
                    className="text-xs"
                  >
                    {getPatientTypeIcon(patient.patientType)}
                    <span className="ml-1 capitalize">{patient.patientType}</span>
                  </Badge>
                  {patient.patientType === "inpatient" && patient.admissionDate && (
                    <span className="text-xs text-gray-500">
                      Day {calculateDaysAdmitted(patient.admissionDate)}
                    </span>
                  )}
                </div>
                
                <div className="flex items-center space-x-1 text-xs text-gray-600">
                  <MapPin className="h-3 w-3" />
                  <span className="truncate">
                    {patient.ward}
                    {patient.roomNumber && ` • Room ${patient.roomNumber}`}
                  </span>
                </div>
              </div>
            </CardHeader>
            
            <CardContent className="space-y-3 lg:space-y-4">
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs lg:text-sm text-gray-600">Condition</span>
                  <span className="font-medium text-xs lg:text-sm truncate max-w-32">{patient.condition}</span>
                </div>
              </div>

              {/* Action Button */}
              <div className="pt-2">
                <Button 
                  size="sm" 
                  className="w-full bg-[#F3C788] hover:bg-[#F3C788]/80 text-black text-xs lg:text-sm"
                  onClick={() => onViewPatient?.(patient.id)}
                >
                  <FileText className="mr-2 h-3 w-3 lg:h-4 lg:w-4" />
                  View Record
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* See more patients button at bottom */}
      <div className="flex justify-center pt-4 lg:pt-6">
        <Button className="bg-[#F3C788] hover:bg-[#F3C788]/80 text-black px-6 lg:px-8 py-2">
          <span className="text-sm font-normal">See more patients</span>
        </Button>
      </div>

      {filteredPatients.length === 0 && (
        <Card className="bg-white/20 backdrop-blur-sm border border-[#092d13]/20 shadow-lg">
          <CardContent className="p-8 lg:p-12 text-center">
            <User className="h-10 w-10 lg:h-12 lg:w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No patients found</h3>
            <p className="text-gray-600">Try adjusting your search or filter criteria.</p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}