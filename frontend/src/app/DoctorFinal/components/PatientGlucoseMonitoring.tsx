import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { 
  Activity,
  Plus,
  TrendingUp,
  TrendingDown,
  AlertTriangle,
  CheckCircle,
  Clock,
  Calendar,
  Target,
  BarChart3
} from "lucide-react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart as RechartsBarChart, Bar } from 'recharts';

interface GlucoseReading {
  id: string;
  value: number;
  timestamp: string;
  type: "fasting" | "postprandial" | "random" | "bedtime";
  notes?: string;
  mealInfo?: string;
}

interface DailyStats {
  date: string;
  average: number;
  min: number;
  max: number;
  readingsCount: number;
  timeInRange: number; // percentage
}

interface PatientGlucoseMonitoringProps {
  patientId: string;
}

export function PatientGlucoseMonitoring({ patientId }: PatientGlucoseMonitoringProps) {
  // Sample glucose readings for the last 30 days
  const glucoseReadings: GlucoseReading[] = [
    { id: "1", value: 142, timestamp: "2024-01-15T07:00:00", type: "fasting" },
    { id: "2", value: 180, timestamp: "2024-01-15T12:30:00", type: "postprandial", mealInfo: "After lunch" },
    { id: "3", value: 165, timestamp: "2024-01-15T19:00:00", type: "postprandial", mealInfo: "After dinner" },
    { id: "4", value: 125, timestamp: "2024-01-15T22:00:00", type: "bedtime" },
    { id: "5", value: 138, timestamp: "2024-01-14T07:15:00", type: "fasting" },
    { id: "6", value: 195, timestamp: "2024-01-14T13:00:00", type: "postprandial", mealInfo: "After lunch" },
    { id: "7", value: 155, timestamp: "2024-01-14T20:00:00", type: "postprandial", mealInfo: "After dinner" },
    { id: "8", value: 130, timestamp: "2024-01-14T22:30:00", type: "bedtime" },
    { id: "9", value: 145, timestamp: "2024-01-13T07:00:00", type: "fasting" },
    { id: "10", value: 175, timestamp: "2024-01-13T12:45:00", type: "postprandial", mealInfo: "After lunch" },
    { id: "11", value: 160, timestamp: "2024-01-13T19:30:00", type: "postprandial", mealInfo: "After dinner" },
    { id: "12", value: 135, timestamp: "2024-01-13T21:45:00", type: "bedtime" },
  ];

  // Process data for charts
  const last7Days = Array.from({ length: 7 }, (_, i) => {
    const date = new Date();
    date.setDate(date.getDate() - i);
    return date.toISOString().split('T')[0];
  }).reverse();

  const dailyStats: DailyStats[] = last7Days.map(date => {
    const dayReadings = glucoseReadings.filter(reading => 
      reading.timestamp.startsWith(date)
    );
    
    if (dayReadings.length === 0) {
      return {
        date: new Date(date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
        average: 0,
        min: 0,
        max: 0,
        readingsCount: 0,
        timeInRange: 0
      };
    }

    const values = dayReadings.map(r => r.value);
    const average = values.reduce((a, b) => a + b, 0) / values.length;
    const min = Math.min(...values);
    const max = Math.max(...values);
    const inRange = values.filter(v => v >= 80 && v <= 180).length;
    const timeInRange = (inRange / values.length) * 100;

    return {
      date: new Date(date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      average: Math.round(average),
      min,
      max,
      readingsCount: values.length,
      timeInRange: Math.round(timeInRange)
    };
  });

  // Chart data for glucose trend
  const trendData = glucoseReadings
    .slice(0, 20)
    .reverse()
    .map(reading => ({
      time: new Date(reading.timestamp).toLocaleDateString('en-US', { 
        month: 'short', 
        day: 'numeric',
        hour: 'numeric'
      }),
      value: reading.value,
      type: reading.type,
      target_min: 80,
      target_max: 180
    }));

  const getReadingStatus = (value: number, type: string) => {
    if (type === "fasting") {
      if (value < 80) return "low";
      if (value <= 130) return "normal";
      return "high";
    } else {
      if (value < 80) return "low";
      if (value <= 180) return "normal";
      return "high";
    }
  };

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

  const getTypeLabel = (type: string) => {
    switch (type) {
      case "fasting":
        return "Fasting";
      case "postprandial":
        return "After Meal";
      case "random":
        return "Random";
      case "bedtime":
        return "Bedtime";
      default:
        return type;
    }
  };

  const formatDateTime = (timestamp: string) => {
    return new Date(timestamp).toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
      hour12: true
    });
  };

  // Calculate current stats
  const recentReadings = glucoseReadings.slice(0, 10);
  const averageGlucose = Math.round(
    recentReadings.reduce((sum, reading) => sum + reading.value, 0) / recentReadings.length
  );
  const timeInRangePercent = Math.round(
    (recentReadings.filter(r => r.value >= 80 && r.value <= 180).length / recentReadings.length) * 100
  );

  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="border-0 shadow-sm">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Average Glucose (7 days)</p>
                <p className="text-2xl font-semibold text-gray-900 mt-1">{averageGlucose} mg/dL</p>
                <div className="flex items-center mt-2">
                  <TrendingDown className="h-3 w-3 text-green-500 mr-1" />
                  <span className="text-xs text-green-500">-5% from last week</span>
                </div>
              </div>
              <div 
                className="p-3 rounded-lg"
                style={{ backgroundColor: '#4B7486' + "20" }}
              >
                <Activity className="h-6 w-6" style={{ color: '#4B7486' }} />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-sm">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Time in Range</p>
                <p className="text-2xl font-semibold text-gray-900 mt-1">{timeInRangePercent}%</p>
                <p className="text-xs text-gray-500 mt-2">Target: 80-180 mg/dL</p>
              </div>
              <div 
                className="p-3 rounded-lg"
                style={{ backgroundColor: '#A4C086' + "20" }}
              >
                <Target className="h-6 w-6" style={{ color: '#A4C086' }} />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-sm">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Daily Readings</p>
                <p className="text-2xl font-semibold text-gray-900 mt-1">4.2</p>
                <p className="text-xs text-gray-500 mt-2">Average per day</p>
              </div>
              <div 
                className="p-3 rounded-lg"
                style={{ backgroundColor: '#092D13' + "20" }}
              >
                <Clock className="h-6 w-6" style={{ color: '#092D13' }} />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Glucose Trend Chart */}
      <Card className="border-0 shadow-sm">
        <CardHeader className="pb-4">
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center space-x-2">
              <TrendingUp className="h-5 w-5" style={{ color: '#4B7486' }} />
              <span>Glucose Trend (Last 20 Readings)</span>
            </CardTitle>
            <Select defaultValue="20">
              <SelectTrigger className="w-40">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="10">Last 10 readings</SelectItem>
                <SelectItem value="20">Last 20 readings</SelectItem>
                <SelectItem value="50">Last 50 readings</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardHeader>
        <CardContent>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={trendData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="time" stroke="#666" fontSize={11} />
                <YAxis stroke="#666" fontSize={12} domain={[60, 220]} />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'white', 
                    border: '1px solid #ccc',
                    borderRadius: '4px'
                  }}
                  formatter={(value, name) => [`${value} mg/dL`, 'Glucose']}
                />
                {/* Target range lines */}
                <Line 
                  type="monotone" 
                  dataKey="target_min" 
                  stroke="#A4C086" 
                  strokeWidth={1} 
                  strokeDasharray="5 5"
                  dot={false}
                />
                <Line 
                  type="monotone" 
                  dataKey="target_max" 
                  stroke="#A4C086" 
                  strokeWidth={1} 
                  strokeDasharray="5 5"
                  dot={false}
                />
                {/* Glucose readings */}
                <Line 
                  type="monotone" 
                  dataKey="value" 
                  stroke="#4B7486" 
                  strokeWidth={3}
                  dot={{ fill: '#4B7486', strokeWidth: 2, r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
          <div className="flex items-center justify-center space-x-6 mt-4 text-sm text-gray-600">
            <div className="flex items-center space-x-2">
              <div className="w-4 h-0.5 bg-green-500 opacity-60"></div>
              <span>Target Range (80-180 mg/dL)</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-4 h-0.5" style={{ backgroundColor: '#4B7486' }}></div>
              <span>Glucose Readings</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Daily Statistics */}
      <Card className="border-0 shadow-sm">
        <CardHeader className="pb-4">
          <CardTitle className="flex items-center space-x-2">
            <BarChart3 className="h-5 w-5" style={{ color: '#A4C086' }} />
            <span>Daily Statistics</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <RechartsBarChart data={dailyStats}>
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
                <Bar dataKey="average" fill="#A4C086" name="Average" />
              </RechartsBarChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      {/* Recent Readings */}
      <Card className="border-0 shadow-sm">
        <CardHeader className="pb-4">
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center space-x-2">
              <Activity className="h-5 w-5" style={{ color: '#4B7486' }} />
              <span>Recent Readings</span>
            </CardTitle>
            <Button size="sm" style={{ backgroundColor: '#4B7486' }}>
              <Plus className="mr-2 h-4 w-4" />
              Add Reading
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {recentReadings.map((reading) => {
              const status = getReadingStatus(reading.value, reading.type);
              return (
                <div key={reading.id} className="flex items-center justify-between p-3 rounded-lg border">
                  <div className="flex items-center space-x-4">
                    <div 
                      className="p-2 rounded-full"
                      style={{ backgroundColor: getStatusColor(status) + "20" }}
                    >
                      <Activity className="h-4 w-4" style={{ color: getStatusColor(status) }} />
                    </div>
                    <div>
                      <div className="flex items-center space-x-2">
                        <span className="font-semibold text-gray-900">
                          {reading.value} mg/dL
                        </span>
                        <Badge 
                          variant="outline"
                          style={{ 
                            backgroundColor: getStatusColor(status) + "20",
                            color: getStatusColor(status),
                            borderColor: getStatusColor(status)
                          }}
                        >
                          {status}
                        </Badge>
                        <Badge variant="secondary" className="text-xs">
                          {getTypeLabel(reading.type)}
                        </Badge>
                      </div>
                      {reading.mealInfo && (
                        <p className="text-sm text-gray-600 mt-1">{reading.mealInfo}</p>
                      )}
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center text-sm text-gray-600">
                      <Calendar className="h-3 w-3 mr-1" />
                      {formatDateTime(reading.timestamp)}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}