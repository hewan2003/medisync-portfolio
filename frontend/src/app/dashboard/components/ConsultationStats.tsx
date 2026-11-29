import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Avatar, AvatarFallback } from "./ui/avatar";
import { Progress } from "./ui/progress";
import { 
  BarChart3, 
  Calendar, 
  Clock, 
  TrendingUp, 
  Star, 
  Heart, 
  Video, 
  Phone, 
  MapPin,
  Award,
  Target
} from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";
import { ChartContainer, ChartConfig } from "./ui/chart";
import { ImageWithFallback } from './figma/ImageWithFallback';

// Sample data for statistics
const monthlyConsultations = [
  { month: "Jul", count: 3 },
  { month: "Aug", count: 2 },
  { month: "Sep", count: 4 },
  { month: "Oct", count: 3 },
  { month: "Nov", count: 5 },
  { month: "Dec", count: 4 },
];

const consultationTypes = [
  { type: "Video", count: 15, color: "#3b82f6" },
  { type: "In-Person", count: 6, color: "#ef4444" },
  { type: "Phone", count: 4, color: "#10b981" },
];

const specialtyStats = [
  { specialty: "Cardiology", visits: 8, lastVisit: "Dec 20, 2024" },
  { specialty: "General Practice", visits: 6, lastVisit: "Dec 18, 2024" },
  { specialty: "Psychiatry", visits: 4, lastVisit: "Dec 15, 2024" },
  { specialty: "Dermatology", visits: 2, lastVisit: "Nov 10, 2024" },
];

const favoriteProviders = [
  {
    name: "Dr. Sarah Johnson",
    specialty: "Cardiologist",
    visits: 8,
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=150&h=150&fit=crop&crop=face"
  },
  {
    name: "Dr. Michael Chen", 
    specialty: "General Practice",
    visits: 6,
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=150&h=150&fit=crop&crop=face"
  },
  {
    name: "Dr. Emily Rodriguez",
    specialty: "Psychiatrist", 
    visits: 4,
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=150&h=150&fit=crop&crop=face"
  }
];

const chartConfig = {
  count: {
    label: "Consultations",
    color: "hsl(var(--chart-1))",
  },
} satisfies ChartConfig;

export function ConsultationStats() {
  const totalConsultations = monthlyConsultations.reduce((sum, month) => sum + month.count, 0);
  const averagePerMonth = (totalConsultations / monthlyConsultations.length).toFixed(1);
  const totalDuration = 1320; // Sample total minutes
  const averageDuration = Math.round(totalDuration / totalConsultations);

  return (
    <div className="space-y-6">
      {/* Overview Stats */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-base text-muted-foreground">Total Consultations</p>
                <p className="text-2xl">{totalConsultations}</p>
                <p className="text-sm text-green-600 mt-1">Last 6 months</p>
              </div>
              <Calendar className="h-8 w-8 text-blue-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-base text-muted-foreground">Avg per Month</p>
                <p className="text-2xl">{averagePerMonth}</p>
                <p className="text-sm text-primary mt-1">Consultations</p>
              </div>
              <TrendingUp className="h-8 w-8 text-green-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-base text-muted-foreground">Total Time</p>
                <p className="text-2xl">{Math.round(totalDuration / 60)}h</p>
                <p className="text-sm text-accent-foreground mt-1">{totalDuration} minutes</p>
              </div>
              <Clock className="h-8 w-8 text-purple-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-base text-muted-foreground">Avg Duration</p>
                <p className="text-2xl">{averageDuration}m</p>
                <p className="text-sm text-accent-foreground mt-1">Per session</p>
              </div>
              <Target className="h-8 w-8 text-orange-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Monthly Trend */}
        <Card>
          <CardHeader>
            <CardTitle>Monthly Consultation Trend</CardTitle>
          </CardHeader>
          <CardContent>
            <ChartContainer config={chartConfig}>
              <ResponsiveContainer width="100%" height={200}>
                <BarChart data={monthlyConsultations}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                  <XAxis 
                    dataKey="month" 
                    tickLine={false}
                    axisLine={false}
                    fontSize={12}
                  />
                  <YAxis 
                    tickLine={false}
                    axisLine={false}
                    fontSize={12}
                  />
                  <Bar dataKey="count" fill="var(--color-count)" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>

        {/* Consultation Types */}
        <Card>
          <CardHeader>
            <CardTitle>Consultation Types</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {consultationTypes.map(type => {
                const percentage = Math.round((type.count / totalConsultations) * 100);
                return (
                  <div key={type.type} className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <div className="flex items-center gap-2">
                        {type.type === "Video" && <Video className="h-4 w-4" style={{color: type.color}} />}
                        {type.type === "Phone" && <Phone className="h-4 w-4" style={{color: type.color}} />}
                        {type.type === "In-Person" && <MapPin className="h-4 w-4" style={{color: type.color}} />}
                        <span>{type.type}</span>
                      </div>
                      <span>{type.count} ({percentage}%)</span>
                    </div>
                    <Progress value={percentage} className="h-2" />
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Specialty Breakdown */}
        <Card>
          <CardHeader>
            <CardTitle>Specialty Breakdown</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {specialtyStats.map((specialty, index) => (
                <div key={specialty.specialty} className="flex items-center justify-between p-4 border rounded-lg">
                  <div>
                    <h4 className="font-medium">{specialty.specialty}</h4>
                    <p className="text-sm text-muted-foreground">Last visit: {specialty.lastVisit}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-medium">{specialty.visits} visits</p>
                    <div className="flex items-center gap-1 mt-1">
                      <div className="flex">
                        {Array.from({ length: Math.min(5, specialty.visits) }).map((_, i) => (
                          <div key={i} className="w-1.5 h-1.5 bg-blue-500 rounded-full mr-0.5"></div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Favorite Providers */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Award className="h-5 w-5 text-yellow-500" />
              Your Top Providers
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {favoriteProviders.map((provider, index) => (
                <div key={provider.name} className="flex items-center gap-4 p-3 border rounded-lg">
                  <div className="flex items-center gap-3 flex-1">
                    <div className="relative">
                      <Avatar className="h-10 w-10">
                        <ImageWithFallback
                          src={provider.image}
                          alt={provider.name}
                          className="h-full w-full object-cover"
                        />
                        <AvatarFallback>
                          {provider.name.split(' ').map(n => n[0]).join('')}
                        </AvatarFallback>
                      </Avatar>
                      {index === 0 && (
                        <div className="absolute -top-1 -right-1 w-4 h-4 bg-yellow-500 rounded-full flex items-center justify-center">
                          <span className="text-xs text-white">1</span>
                        </div>
                      )}
                    </div>
                    <div>
                      <h4 className="font-medium">{provider.name}</h4>
                      <p className="text-sm text-muted-foreground">{provider.specialty}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center gap-1 mb-1">
                      <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                      <span className="text-sm">{provider.rating}</span>
                    </div>
                    <p className="text-sm text-muted-foreground">{provider.visits} visits</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Health Goals Progress */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Heart className="h-5 w-5 text-red-500" />
            Health Goals Progress
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-6 md:grid-cols-3">
            <div className="text-center">
              <div className="relative inline-flex items-center justify-center w-20 h-20 mb-4">
                <Progress value={85} className="w-full h-full rounded-full" />
                <span className="absolute text-sm font-medium">85%</span>
              </div>
              <h4 className="font-medium">Regular Checkups</h4>
              <p className="text-sm text-muted-foreground">4 of 4 completed this year</p>
            </div>
            <div className="text-center">
              <div className="relative inline-flex items-center justify-center w-20 h-20 mb-4">
                <Progress value={70} className="w-full h-full rounded-full" />
                <span className="absolute text-sm font-medium">70%</span>
              </div>
              <h4 className="font-medium">Specialist Follow-ups</h4>
              <p className="text-sm text-muted-foreground">7 of 10 recommended visits</p>
            </div>
            <div className="text-center">
              <div className="relative inline-flex items-center justify-center w-20 h-20 mb-4">
                <Progress value={90} className="w-full h-full rounded-full" />
                <span className="absolute text-sm font-medium">90%</span>
              </div>
              <h4 className="font-medium">Treatment Compliance</h4>
              <p className="text-sm text-muted-foreground">Excellent adherence rate</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}