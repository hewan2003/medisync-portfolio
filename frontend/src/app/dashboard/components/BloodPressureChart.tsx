import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { ChartConfig, ChartContainer, ChartTooltip, ChartTooltipContent } from "./ui/chart";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Area, AreaChart, ReferenceLine, Dot } from "recharts";
import { TrendingDown, Target, AlertCircle, CheckCircle } from "lucide-react";
import { Badge } from "./ui/badge";

const chartData = [
  { day: "Mon", systolic: 145, diastolic: 95, date: "Dec 16" },
  { day: "Tue", systolic: 142, diastolic: 92, date: "Dec 17" },
  { day: "Wed", systolic: 138, diastolic: 88, date: "Dec 18" },
  { day: "Thu", systolic: 135, diastolic: 85, date: "Dec 19" },
  { day: "Fri", systolic: 132, diastolic: 82, date: "Dec 20" },
  { day: "Sat", systolic: 128, diastolic: 78, date: "Dec 21" },
  { day: "Sun", systolic: 125, diastolic: 75, date: "Dec 22" },
];

const chartConfig = {
  systolic: {
    label: "Systolic",
    color: "#ef4444",
  },
  diastolic: {
    label: "Diastolic", 
    color: "#65982f",
  },
} satisfies ChartConfig;

// Custom tooltip component
const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    const data = payload[0].payload;
    const systolicValue = data.systolic;
    const diastolicValue = data.diastolic;
    
    const getBPCategory = (sys: number, dia: number) => {
      if (sys < 120 && dia < 80) return { category: "Normal", color: "text-green-600" };
      if (sys < 130 && dia < 80) return { category: "Elevated", color: "text-yellow-600" };
      if (sys < 140 || dia < 90) return { category: "High Stage 1", color: "text-orange-600" };
      if (sys < 180 || dia < 120) return { category: "High Stage 2", color: "text-red-600" };
      return { category: "Hypertensive Crisis", color: "text-red-800" };
    };
    
    const bpCategory = getBPCategory(systolicValue, diastolicValue);
    
    return (
      <div className="bg-white p-4 border rounded-lg shadow-lg">
        <p className="font-medium">{data.date} ({label})</p>
        <div className="mt-2 space-y-1">
          <div className="flex items-center justify-between">
            <span className="text-red-500">Systolic:</span>
            <span className="font-medium">{systolicValue} mmHg</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-primary">Diastolic:</span>
            <span className="font-medium">{diastolicValue} mmHg</span>
          </div>
          <div className="pt-1 border-t">
            <span className={`text-sm ${bpCategory.color}`}>{bpCategory.category}</span>
          </div>
        </div>
      </div>
    );
  }
  return null;
};

// Custom dot component for latest reading
const CustomDot = ({ cx, cy, payload }: any) => {
  if (payload.day === "Sun") {
    return <Dot cx={cx} cy={cy} r={6} fill="#ef4444" stroke="#ffffff" strokeWidth={2} />;
  }
  return null;
};

export function BloodPressureChart() {
  const latestReading = chartData[chartData.length - 1];
  const firstReading = chartData[0];
  const systolicChange = latestReading.systolic - firstReading.systolic;
  const diastolicChange = latestReading.diastolic - firstReading.diastolic;
  
  const getBPStatus = (sys: number, dia: number) => {
    if (sys < 120 && dia < 80) return { status: "Optimal", color: "bg-green-100 text-green-800", icon: CheckCircle };
    if (sys < 130 && dia < 80) return { status: "Normal", color: "bg-green-100 text-green-600", icon: CheckCircle };
    if (sys < 140 || dia < 90) return { status: "Elevated", color: "bg-yellow-100 text-yellow-700", icon: AlertCircle };
    return { status: "High", color: "bg-red-100 text-red-800", icon: AlertCircle };
  };
  
  const currentStatus = getBPStatus(latestReading.systolic, latestReading.diastolic);
  const StatusIcon = currentStatus.icon;

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>Blood Pressure Analysis</CardTitle>
            <CardDescription>Weekly trend with target zones and insights</CardDescription>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2">
              <StatusIcon className="h-4 w-4" />
              <Badge variant="secondary" className={`${currentStatus.color}`}>
                {currentStatus.status}
              </Badge>
            </div>
            <div className="flex items-center gap-2 text-green-600">
              <TrendingDown className="h-4 w-4" />
              <span className="text-sm">Improving</span>
            </div>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig}>
          <ResponsiveContainer width="100%" height={350}>
            <AreaChart data={chartData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
              <defs>
                <linearGradient id="systolicGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#ef4444" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="diastolicGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#65982f" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#65982f" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              
              {/* Target zone reference lines */}
              <ReferenceLine y={120} stroke="#10b981" strokeDasharray="5 5" strokeWidth={1} />
              <ReferenceLine y={80} stroke="#10b981" strokeDasharray="5 5" strokeWidth={1} />
              <ReferenceLine y={140} stroke="#f59e0b" strokeDasharray="5 5" strokeWidth={1} />
              <ReferenceLine y={90} stroke="#f59e0b" strokeDasharray="5 5" strokeWidth={1} />
              
              <XAxis 
                dataKey="day" 
                tickLine={false}
                axisLine={false}
                tickMargin={12}
                fontSize={12}
                tick={{ fill: '#64748b' }}
              />
              <YAxis 
                domain={[60, 160]}
                tickLine={false}
                axisLine={false}
                tickMargin={12}
                fontSize={12}
                tick={{ fill: '#64748b' }}
              />
              <ChartTooltip 
                content={<CustomTooltip />}
                cursor={{ stroke: '#e2e8f0', strokeWidth: 1 }}
              />
              
              {/* Areas for gradient fill */}
              <Area
                type="monotone"
                dataKey="systolic"
                stroke="#ef4444"
                fillOpacity={1}
                fill="url(#systolicGradient)"
                strokeWidth={3}
              />
              <Area
                type="monotone"
                dataKey="diastolic"
                stroke="#65982f"
                fillOpacity={1}
                fill="url(#diastolicGradient)"
                strokeWidth={3}
              />
              
              {/* Lines on top for better visibility */}
              <Line
                type="monotone"
                dataKey="systolic"
                stroke="#ef4444"
                strokeWidth={3}
                dot={{ fill: "#ef4444", strokeWidth: 2, r: 4 }}
                activeDot={{ r: 6, stroke: "#ef4444", strokeWidth: 2, fill: "#ffffff" }}
              />
              <Line
                type="monotone"
                dataKey="diastolic"
                stroke="#65982f"
                strokeWidth={3}
                dot={{ fill: "#65982f", strokeWidth: 2, r: 4 }}
                activeDot={{ r: 6, stroke: "#65982f", strokeWidth: 2, fill: "#ffffff" }}
              />
            </AreaChart>
          </ResponsiveContainer>
        </ChartContainer>
        
        {/* Enhanced stats section */}
        <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-4 p-4 bg-muted/30 rounded-lg">
          <div className="text-center">
            <p className="text-2xl font-medium text-red-500">{latestReading.systolic}</p>
            <p className="text-sm text-muted-foreground">Systolic</p>
            <p className="text-xs text-green-600">{systolicChange > 0 ? '+' : ''}{systolicChange} from start</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-medium text-primary">{latestReading.diastolic}</p>
            <p className="text-sm text-muted-foreground">Diastolic</p>
            <p className="text-xs text-green-600">{diastolicChange > 0 ? '+' : ''}{diastolicChange} from start</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-medium">7</p>
            <p className="text-sm text-muted-foreground">Days Tracked</p>
            <p className="text-xs text-muted-foreground">This week</p>
          </div>
          <div className="text-center">
            <div className="flex items-center justify-center gap-1">
              <Target className="h-4 w-4 text-green-500" />
              <p className="text-2xl font-medium text-green-500">82%</p>
            </div>
            <p className="text-sm text-muted-foreground">Goal Progress</p>
            <p className="text-xs text-muted-foreground">Target: &lt;130/80</p>
          </div>
        </div>
        
        {/* Target zones legend */}
        <div className="mt-4 flex flex-wrap gap-4 text-xs text-muted-foreground">
          <div className="flex items-center gap-2">
            <div className="w-3 h-px bg-green-500 border-dashed border-t"></div>
            <span>Normal Zone (&lt;120/80)</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-px bg-yellow-500 border-dashed border-t"></div>
            <span>Elevated Zone (&lt;140/90)</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}