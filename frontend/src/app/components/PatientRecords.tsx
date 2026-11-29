'use client'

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
  Edit, 
  Activity,
  Calendar,
  User,
  SortAsc,
  SortDesc
} from "lucide-react";
import { toast } from "sonner";

interface Patient {
  id: string;
  name: string;
  age: number;
  condition: string;
  lastVisit: string;
  avatar?: string;
  status: "stable" | "critical" | "improving" | "attention";
  gender: "male" | "female";
  bloodType: string;
}

interface PatientRecordsProps {
  patients?: Patient[];
  onViewPatient?: (patientId: string) => void;
  onWriteDiagnosis?: (patientId: string) => void;
  onViewGlucoseData?: (patientId: string) => void;
}

export function PatientRecords({ 
  patients = [
    {
      id: "1",
      name: "Emily Rodriguez",
      age: 34,
      condition: "Type 2 Diabetes",
      lastVisit: "2024-01-15",
      status: "stable",
      gender: "female",
      bloodType: "A+"
    },
    {
      id: "2", 
      name: "Michael Chen",
      age: 67,
      condition: "Hypertension",
      lastVisit: "2024-01-10",
      status: "attention",
      gender: "male",
      bloodType: "O-"
    },
    {
      id: "3",
      name: "Sarah Johnson",
      age: 45,
      condition: "Heart Disease",
      lastVisit: "2024-01-12",
      status: "improving",
      gender: "female", 
      bloodType: "B+"
    },
    {
      id: "4",
      name: "David Wilson",
      age: 52,
      condition: "Type 1 Diabetes",
      lastVisit: "2024-01-08",
      status: "stable",
      gender: "male",
      bloodType: "AB+"
    },
    {
      id: "5",
      name: "Lisa Anderson",
      age: 28,
      condition: "Gestational Diabetes",
      lastVisit: "2024-01-14",
      status: "critical",
      gender: "female",
      bloodType: "A-"
    },
    {
      id: "6",
      name: "Robert Taylor",
      age: 39,
      condition: "Pre-diabetes",
      lastVisit: "2024-01-11",
      status: "improving",
      gender: "male",
      bloodType: "O+"
    }
  ],
  onViewPatient,
  onWriteDiagnosis,
  onViewGlucoseData
}: PatientRecordsProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [conditionFilter, setConditionFilter] = useState("all");
  const [sortBy, setSortBy] = useState("name");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc");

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
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now.getTime() - date.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 1) return "Yesterday";
    if (diffDays <= 7) return `${diffDays} days ago`;
    return date.toLocaleDateString();
  };

  // Filter and sort patients
  const filteredPatients = patients
    .filter(patient => {
      const matchesSearch = patient.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           patient.condition.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesStatus = statusFilter === "all" || patient.status === statusFilter;
      const matchesCondition = conditionFilter === "all" || 
                              patient.condition.toLowerCase().includes(conditionFilter.toLowerCase());
      return matchesSearch && matchesStatus && matchesCondition;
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
        case "lastVisit":
          compareValue = new Date(a.lastVisit).getTime() - new Date(b.lastVisit).getTime();
          break;
        default:
          compareValue = 0;
      }
      return sortOrder === "asc" ? compareValue : -compareValue;
    });

  const uniqueConditions = [...new Set(patients.map(p => p.condition))];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Patient Records</h1>
          <p className="text-gray-600">Manage and review patient information</p>
        </div>
        <Badge variant="secondary" style={{ backgroundColor: '#A4C086', color: 'white' }}>
          {filteredPatients.length} patients
        </Badge>
      </div>

      {/* Search and Filters */}
      <Card className="bg-white/20 backdrop-blur-sm border border-[#092d13]/20 shadow-lg">
        <CardContent className="p-6">
          <div className="flex flex-col lg:flex-row gap-4">
            {/* Search */}
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <Input
                placeholder="Search patients by name or condition..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>

            {/* Filters */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-full sm:w-[180px]">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="stable">Stable</SelectItem>
                  <SelectItem value="critical">Critical</SelectItem>
                  <SelectItem value="improving">Improving</SelectItem>
                  <SelectItem value="attention">Needs Attention</SelectItem>
                </SelectContent>
              </Select>

              <Select value={conditionFilter} onValueChange={setConditionFilter}>
                <SelectTrigger className="w-full sm:w-[180px]">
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
                <SelectTrigger className="w-full sm:w-[140px]">
                  <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="name">Name</SelectItem>
                  <SelectItem value="age">Age</SelectItem>
                  <SelectItem value="lastVisit">Last Visit</SelectItem>
                </SelectContent>
              </Select>

              <Button
                variant="outline"
                size="sm"
                onClick={() => setSortOrder(sortOrder === "asc" ? "desc" : "asc")}
                className="w-full sm:w-auto"
              >
                {sortOrder === "asc" ? <SortAsc className="h-4 w-4" /> : <SortDesc className="h-4 w-4" />}
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Patient Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {filteredPatients.map((patient) => (
          <Card key={patient.id} className="bg-white/20 backdrop-blur-sm border border-[#092d13]/20 shadow-lg hover:shadow-xl transition-shadow">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <Avatar className="h-12 w-12">
                    <AvatarImage src={patient.avatar} alt={patient.name} />
                    <AvatarFallback style={{ backgroundColor: '#4B7486', color: 'white' }}>
                      {patient.name.split(' ').map(n => n[0]).join('')}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <h3 className="font-semibold text-gray-900">{patient.name}</h3>
                    <div className="flex items-center space-x-2 text-sm text-gray-600">
                      <User className="h-3 w-3" />
                      <span>{patient.age} years • {patient.gender} • {patient.bloodType}</span>
                    </div>
                  </div>
                </div>
                <Badge 
                  variant="secondary"
                  style={{ 
                    backgroundColor: getStatusColor(patient.status) + "20", 
                    color: getStatusColor(patient.status),
                    border: `1px solid ${getStatusColor(patient.status)}`
                  }}
                >
                  {getStatusText(patient.status)}
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Condition</span>
                  <span className="font-medium">{patient.condition}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600 flex items-center">
                    <Calendar className="h-3 w-3 mr-1" />
                    Last Visit
                  </span>
                  <span className="text-sm">{formatDate(patient.lastVisit)}</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col space-y-2 pt-2">
                <Button 
                  size="sm" 
                  className="w-full bg-[#F3C788] hover:bg-[#F3C788]/80 text-black"
                  onClick={() => onViewPatient?.(patient.id)}
                >
                  <FileText className="mr-2 h-4 w-4" />
                  View Record
                </Button>
                <div className="flex space-x-2">
                  <Button 
                    size="sm" 
                    className="flex-1 bg-[#F3C788] hover:bg-[#F3C788]/80 text-black"
                    onClick={() => {
                      if (onWriteDiagnosis) {
                        onWriteDiagnosis(patient.id);
                      } else {
                        toast.info(`Opening diagnosis form for ${patient.name}...`);
                      }
                    }}
                  >
                    <Edit className="mr-2 h-4 w-4" />
                    Diagnosis
                  </Button>
                  <Button 
                    size="sm" 
                    className="flex-1 bg-[#F3C788] hover:bg-[#F3C788]/80 text-black"
                    onClick={() => {
                      if (onViewGlucoseData) {
                        onViewGlucoseData(patient.id);
                      } else {
                        toast.info(`Opening glucose data for ${patient.name}...`);
                      }
                    }}
                  >
                    <Activity className="mr-2 h-4 w-4" />
                    Glucose
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* See more patients button at bottom */}
      <div className="flex justify-center pt-6">
        <Button className="bg-[#F3C788] hover:bg-[#F3C788]/80 text-black px-8 py-2">
          <span className="text-sm font-normal">See more patients</span>
        </Button>
      </div>

      {filteredPatients.length === 0 && (
        <Card className="bg-white/20 backdrop-blur-sm border border-[#092d13]/20 shadow-lg">
          <CardContent className="p-12 text-center">
            <User className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No patients found</h3>
            <p className="text-gray-600">Try adjusting your search or filter criteria.</p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}