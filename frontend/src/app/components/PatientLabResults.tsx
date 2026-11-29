import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { 
  TestTube,
  Plus,
  TrendingUp,
  TrendingDown,
  Minus,
  AlertTriangle,
  CheckCircle,
  Calendar,
  Download
} from "lucide-react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface LabResult {
  id: string;
  testName: string;
  value: number;
  unit: string;
  referenceRange: string;
  status: "normal" | "high" | "low" | "critical";
  date: string;
  orderedBy: string;
  category: string;
}

interface LabTest {
  id: string;
  testName: string;
  category: string;
  results: LabResult[];
}

interface PatientLabResultsProps {
  patientId: string;
}

export function PatientLabResults({ patientId }: PatientLabResultsProps) {
  const labTests: LabTest[] = [
    {
      id: "1",
      testName: "HbA1c",
      category: "Diabetes Management",
      results: [
        {
          id: "1-1",
          testName: "HbA1c",
          value: 7.2,
          unit: "%",
          referenceRange: "<7.0%",
          status: "high",
          date: "2024-01-15",
          orderedBy: "Dr. Sarah Johnson",
          category: "Diabetes Management"
        },
        {
          id: "1-2",
          testName: "HbA1c",
          value: 7.8,
          unit: "%",
          referenceRange: "<7.0%",
          status: "high",
          date: "2023-10-15",
          orderedBy: "Dr. Sarah Johnson",
          category: "Diabetes Management"
        },
        {
          id: "1-3",
          testName: "HbA1c",
          value: 8.1,
          unit: "%",
          referenceRange: "<7.0%",
          status: "high",
          date: "2023-07-15",
          orderedBy: "Dr. Michael Chen",
          category: "Diabetes Management"
        }
      ]
    },
    {
      id: "2",
      testName: "Fasting Glucose",
      category: "Diabetes Management",
      results: [
        {
          id: "2-1",
          testName: "Fasting Glucose",
          value: 145,
          unit: "mg/dL",
          referenceRange: "70-100 mg/dL",
          status: "high",
          date: "2024-01-15",
          orderedBy: "Dr. Sarah Johnson",
          category: "Diabetes Management"
        },
        {
          id: "2-2",
          testName: "Fasting Glucose",
          value: 158,
          unit: "mg/dL",
          referenceRange: "70-100 mg/dL",
          status: "high",
          date: "2023-12-15",
          orderedBy: "Dr. Sarah Johnson",
          category: "Diabetes Management"
        }
      ]
    },
    {
      id: "3",
      testName: "Total Cholesterol",
      category: "Lipid Panel",
      results: [
        {
          id: "3-1",
          testName: "Total Cholesterol",
          value: 195,
          unit: "mg/dL",
          referenceRange: "<200 mg/dL",
          status: "normal",
          date: "2024-01-15",
          orderedBy: "Dr. Sarah Johnson",
          category: "Lipid Panel"
        }
      ]
    },
    {
      id: "4",
      testName: "LDL Cholesterol",
      category: "Lipid Panel",
      results: [
        {
          id: "4-1",
          testName: "LDL Cholesterol",
          value: 125,
          unit: "mg/dL",
          referenceRange: "<100 mg/dL",
          status: "high",
          date: "2024-01-15",
          orderedBy: "Dr. Sarah Johnson",
          category: "Lipid Panel"
        }
      ]
    },
    {
      id: "5",
      testName: "Blood Pressure",
      category: "Vital Signs",
      results: [
        {
          id: "5-1",
          testName: "Systolic BP",
          value: 138,
          unit: "mmHg",
          referenceRange: "<120 mmHg",
          status: "high",
          date: "2024-01-15",
          orderedBy: "Dr. Sarah Johnson",
          category: "Vital Signs"
        }
      ]
    }
  ];

  // Prepare chart data for trends
  const hba1cTrendData = labTests
    .find(test => test.testName === "HbA1c")
    ?.results.reverse()
    .map(result => ({
      date: new Date(result.date).toLocaleDateString('en-US', { month: 'short', year: 'numeric' }),
      value: result.value,
      target: 7.0
    })) || [];

  const glucoseTrendData = labTests
    .find(test => test.testName === "Fasting Glucose")
    ?.results.reverse()
    .map(result => ({
      date: new Date(result.date).toLocaleDateString('en-US', { month: 'short', year: 'numeric' }),
      value: result.value,
      target: 100
    })) || [];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "normal":
        return "#A4C086";
      case "high":
        return "#ffc107";
      case "low":
        return "#17a2b8";
      case "critical":
        return "#dc3545";
      default:
        return "#A4C086";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "normal":
        return <CheckCircle className="h-4 w-4" />;
      case "high":
        return <TrendingUp className="h-4 w-4" />;
      case "low":
        return <TrendingDown className="h-4 w-4" />;
      case "critical":
        return <AlertTriangle className="h-4 w-4" />;
      default:
        return <Minus className="h-4 w-4" />;
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const categories = [...new Set(labTests.map(test => test.category))];

  return (
    <div className="space-y-6">
      {/* Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {labTests.slice(0, 4).map(test => {
          const latestResult = test.results[0];
          return (
            <Card key={test.id} className="border-0 shadow-sm">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <p className="text-sm text-gray-600">{test.testName}</p>
                    <p className="text-xl font-semibold text-gray-900 mt-1">
                      {latestResult.value} {latestResult.unit}
                    </p>
                    <p className="text-xs text-gray-500 mt-1">
                      Target: {latestResult.referenceRange}
                    </p>
                  </div>
                  <div 
                    className="p-2 rounded-lg"
                    style={{ backgroundColor: getStatusColor(latestResult.status) + "20" }}
                  >
                    <div style={{ color: getStatusColor(latestResult.status) }}>
                      {getStatusIcon(latestResult.status)}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Trend Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* HbA1c Trend */}
        <Card className="border-0 shadow-sm">
          <CardHeader className="pb-4">
            <CardTitle className="flex items-center space-x-2">
              <TrendingUp className="h-5 w-5" style={{ color: '#4B7486' }} />
              <span>HbA1c Trend</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={hba1cTrendData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="date" stroke="#666" fontSize={12} />
                  <YAxis stroke="#666" fontSize={12} />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'white', 
                      border: '1px solid #ccc',
                      borderRadius: '4px'
                    }}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="value" 
                    stroke="#4B7486" 
                    strokeWidth={3}
                    dot={{ fill: '#4B7486', strokeWidth: 2, r: 4 }}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="target" 
                    stroke="#dc3545" 
                    strokeWidth={2} 
                    strokeDasharray="5 5"
                    dot={false}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
            <p className="text-xs text-gray-500 mt-2">
              Red dashed line indicates target level (&lt;7.0%)
            </p>
          </CardContent>
        </Card>

        {/* Glucose Trend */}
        <Card className="border-0 shadow-sm">
          <CardHeader className="pb-4">
            <CardTitle className="flex items-center space-x-2">
              <TrendingUp className="h-5 w-5" style={{ color: '#A4C086' }} />
              <span>Fasting Glucose Trend</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={glucoseTrendData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="date" stroke="#666" fontSize={12} />
                  <YAxis stroke="#666" fontSize={12} />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'white', 
                      border: '1px solid #ccc',
                      borderRadius: '4px'
                    }}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="value" 
                    stroke="#A4C086" 
                    strokeWidth={3}
                    dot={{ fill: '#A4C086', strokeWidth: 2, r: 4 }}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="target" 
                    stroke="#dc3545" 
                    strokeWidth={2} 
                    strokeDasharray="5 5"
                    dot={false}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
            <p className="text-xs text-gray-500 mt-2">
              Red dashed line indicates target level (&lt;100 mg/dL)
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Detailed Results by Category */}
      {categories.map(category => (
        <Card key={category} className="border-0 shadow-sm">
          <CardHeader className="pb-4">
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center space-x-2">
                <TestTube className="h-5 w-5" style={{ color: '#4B7486' }} />
                <span>{category}</span>
              </CardTitle>
              <div className="flex space-x-2">
                <Button size="sm" variant="outline">
                  <Download className="mr-2 h-4 w-4" />
                  Export
                </Button>
                <Button size="sm" style={{ backgroundColor: '#4B7486' }}>
                  <Plus className="mr-2 h-4 w-4" />
                  Order Test
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {labTests
                .filter(test => test.category === category)
                .map(test => (
                  <div key={test.id}>
                    <h4 className="font-semibold text-gray-900 mb-3">{test.testName}</h4>
                    <div className="space-y-2">
                      {test.results.map(result => (
                        <div key={result.id} className="flex items-center justify-between p-3 rounded-lg border">
                          <div className="flex items-center space-x-4">
                            <div 
                              className="p-2 rounded-full"
                              style={{ backgroundColor: getStatusColor(result.status) + "20" }}
                            >
                              <div style={{ color: getStatusColor(result.status) }}>
                                {getStatusIcon(result.status)}
                              </div>
                            </div>
                            <div>
                              <div className="flex items-center space-x-2">
                                <span className="font-semibold text-gray-900">
                                  {result.value} {result.unit}
                                </span>
                                <Badge 
                                  variant="outline"
                                  style={{ 
                                    backgroundColor: getStatusColor(result.status) + "20",
                                    color: getStatusColor(result.status),
                                    borderColor: getStatusColor(result.status)
                                  }}
                                >
                                  {result.status}
                                </Badge>
                              </div>
                              <p className="text-sm text-gray-600">
                                Reference: {result.referenceRange}
                              </p>
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="flex items-center text-sm text-gray-600">
                              <Calendar className="h-3 w-3 mr-1" />
                              {formatDate(result.date)}
                            </div>
                            <p className="text-xs text-gray-500 mt-1">
                              Ordered by {result.orderedBy}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}