import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Badge } from "./ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "./ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Switch } from "./ui/switch";
import { Separator } from "./ui/separator";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from "recharts";
import { Plus, Bell, TrendingDown, TrendingUp, Activity, Target, Clock, Calendar } from "lucide-react";
import { toast } from "sonner";

// Mock data for the last 14 days showing improving glucose control
const mockGlucoseData = [
  { date: "Dec 15", fasting: 145, beforeMeal: 158, afterMeal: 195, bedtime: 142, day: "Day 1" },
  { date: "Dec 16", fasting: 142, beforeMeal: 155, afterMeal: 188, bedtime: 138, day: "Day 2" },
  { date: "Dec 17", fasting: 138, beforeMeal: 148, afterMeal: 182, bedtime: 135, day: "Day 3" },
  { date: "Dec 18", fasting: 135, beforeMeal: 145, afterMeal: 175, bedtime: 132, day: "Day 4" },
  { date: "Dec 19", fasting: 132, beforeMeal: 142, afterMeal: 168, bedtime: 128, day: "Day 5" },
  { date: "Dec 20", fasting: 128, beforeMeal: 138, afterMeal: 162, bedtime: 125, day: "Day 6" },
  { date: "Dec 21", fasting: 125, beforeMeal: 135, afterMeal: 155, bedtime: 122, day: "Day 7" },
  { date: "Dec 22", fasting: 122, beforeMeal: 132, afterMeal: 148, bedtime: 118, day: "Day 8" },
  { date: "Dec 23", fasting: 118, beforeMeal: 128, afterMeal: 142, bedtime: 115, day: "Day 9" },
  { date: "Dec 24", fasting: 115, beforeMeal: 125, afterMeal: 138, bedtime: 112, day: "Day 10" },
  { date: "Dec 25", fasting: 112, beforeMeal: 122, afterMeal: 135, bedtime: 108, day: "Day 11" },
  { date: "Dec 26", fasting: 108, beforeMeal: 118, afterMeal: 132, bedtime: 105, day: "Day 12" },
  { date: "Dec 27", fasting: 105, beforeMeal: 115, afterMeal: 128, bedtime: 102, day: "Day 13" },
  { date: "Dec 28", fasting: 102, beforeMeal: 112, afterMeal: 125, bedtime: 98, day: "Today" }
];

const reminderTypes = [
  { value: "fasting", label: "Fasting Glucose", description: "Before breakfast" },
  { value: "beforeMeal", label: "Pre-meal Glucose", description: "Before lunch/dinner" },
  { value: "afterMeal", label: "Post-meal Glucose", description: "2 hours after meals" },
  { value: "bedtime", label: "Bedtime Glucose", description: "Before sleep" },
  { value: "medication", label: "Medication", description: "Insulin/oral medications" },
  { value: "ketones", label: "Ketone Check", description: "When glucose >250 mg/dL" }
];

export default function DiabetesTracker() {
  const [reminders, setReminders] = useState([
    { id: 1, type: "fasting", time: "07:00", enabled: true, label: "Fasting Glucose" },
    { id: 2, type: "beforeMeal", time: "12:00", enabled: true, label: "Pre-lunch Glucose" },
    { id: 3, type: "afterMeal", time: "14:00", enabled: true, label: "Post-lunch Glucose" },
    { id: 4, type: "beforeMeal", time: "18:00", enabled: true, label: "Pre-dinner Glucose" },
    { id: 5, type: "bedtime", time: "22:00", enabled: true, label: "Bedtime Glucose" }
  ]);
  
  const [newReminder, setNewReminder] = useState({
    type: "",
    time: "",
    label: ""
  });

  const [isAddingReminder, setIsAddingReminder] = useState(false);

  const handleAddReminder = () => {
    if (newReminder.type && newReminder.time) {
      const reminderType = reminderTypes.find(r => r.value === newReminder.type);
      const newId = Math.max(...reminders.map(r => r.id)) + 1;
      
      setReminders([...reminders, {
        id: newId,
        type: newReminder.type,
        time: newReminder.time,
        enabled: true,
        label: newReminder.label || reminderType?.label || "Custom Reminder"
      }]);
      
      setNewReminder({ type: "", time: "", label: "" });
      setIsAddingReminder(false);
      toast.success("Diabetes reminder added successfully!");
    }
  };

  const toggleReminder = (id: number) => {
    setReminders(reminders.map(reminder => 
      reminder.id === id ? { ...reminder, enabled: !reminder.enabled } : reminder
    ));
    toast.success("Reminder updated!");
  };

  const deleteReminder = (id: number) => {
    setReminders(reminders.filter(reminder => reminder.id !== id));
    toast.success("Reminder deleted!");
  };

  const getGlucoseStatus = (value: number) => {
    if (value < 70) return { status: "Low", color: "bg-yellow-500", textColor: "text-yellow-700" };
    if (value <= 100) return { status: "Normal", color: "bg-primary", textColor: "text-primary" };
    if (value <= 125) return { status: "Pre-diabetic", color: "bg-orange-500", textColor: "text-orange-700" };
    return { status: "High", color: "bg-red-500", textColor: "text-red-700" };
  };

  const currentGlucose = mockGlucoseData[mockGlucoseData.length - 1];
  const previousGlucose = mockGlucoseData[mockGlucoseData.length - 8];
  const avgChange = ((currentGlucose.fasting - previousGlucose.fasting) / previousGlucose.fasting * 100);

  return (
    <Card className="h-full">
      <CardHeader className="flex flex-row items-center justify-between pb-4">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-blue-50 rounded-lg">
            <Activity className="h-6 w-6 text-blue-600" />
          </div>
          <div>
            <CardTitle className="text-xl">Diabetes Tracker</CardTitle>
            <p className="text-sm text-muted-foreground">Monitor glucose levels & medication</p>
          </div>
        </div>
        <Dialog open={isAddingReminder} onOpenChange={setIsAddingReminder}>
          <DialogTrigger asChild>
            <Button size="sm" className="gap-2">
              <Plus className="h-4 w-4" />
              Add Reminder
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle>Add Diabetes Reminder</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="reminder-type">Measurement Type</Label>
                <Select value={newReminder.type} onValueChange={(value) => setNewReminder({...newReminder, type: value})}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select measurement type" />
                  </SelectTrigger>
                  <SelectContent>
                    {reminderTypes.map((type) => (
                      <SelectItem key={type.value} value={type.value}>
                        <div>
                          <div className="text-sm">{type.label}</div>
                          <div className="text-xs text-muted-foreground">{type.description}</div>
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="reminder-time">Time</Label>
                <Input
                  id="reminder-time"
                  type="time"
                  value={newReminder.time}
                  onChange={(e) => setNewReminder({...newReminder, time: e.target.value})}
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="reminder-label">Custom Label (Optional)</Label>
                <Input
                  id="reminder-label"
                  placeholder="e.g., Morning insulin"
                  value={newReminder.label}
                  onChange={(e) => setNewReminder({...newReminder, label: e.target.value})}
                />
              </div>
              
              <div className="flex gap-2 pt-2">
                <Button onClick={handleAddReminder} className="flex-1">
                  Add Reminder
                </Button>
                <Button variant="outline" onClick={() => setIsAddingReminder(false)} className="flex-1">
                  Cancel
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </CardHeader>
      
      <CardContent className="space-y-6">
        {/* Current Status */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="text-center p-3 bg-muted/30 rounded-lg">
            <div className="text-2xl font-semibold">{currentGlucose.fasting}</div>
            <div className="text-xs text-muted-foreground">mg/dL Fasting</div>
            <Badge variant="secondary" className={`mt-1 ${getGlucoseStatus(currentGlucose.fasting).textColor}`}>
              {getGlucoseStatus(currentGlucose.fasting).status}
            </Badge>
          </div>
          <div className="text-center p-3 bg-muted/30 rounded-lg">
            <div className="text-2xl font-semibold">{currentGlucose.afterMeal}</div>
            <div className="text-xs text-muted-foreground">mg/dL Post-meal</div>
            <Badge variant="secondary" className={`mt-1 ${getGlucoseStatus(currentGlucose.afterMeal).textColor}`}>
              {getGlucoseStatus(currentGlucose.afterMeal).status}
            </Badge>
          </div>
          <div className="text-center p-3 bg-muted/30 rounded-lg">
            <div className="flex items-center justify-center gap-1">
              {avgChange < 0 ? (
                <TrendingDown className="h-4 w-4 text-primary" />
              ) : (
                <TrendingUp className="h-4 w-4 text-red-500" />
              )}
              <span className={`text-xl font-semibold ${avgChange < 0 ? 'text-primary' : 'text-red-500'}`}>
                {Math.abs(avgChange).toFixed(1)}%
              </span>
            </div>
            <div className="text-xs text-muted-foreground">Weekly Change</div>
          </div>
          <div className="text-center p-3 bg-muted/30 rounded-lg">
            <div className="flex items-center justify-center gap-1">
              <Target className="h-4 w-4 text-primary" />
              <span className="text-xl font-semibold text-primary">7.2%</span>
            </div>
            <div className="text-xs text-muted-foreground">Target A1C</div>
          </div>
        </div>

        {/* Glucose Trend Chart */}
        <div className="h-64">
          <div className="flex items-center gap-2 mb-4">
            <h3 className="text-lg font-medium">14-Day Glucose Trends</h3>
            <Badge variant="secondary" className="gap-1">
              <TrendingDown className="h-3 w-3" />
              Improving
            </Badge>
          </div>
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={mockGlucoseData}>
              <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
              <XAxis 
                dataKey="day" 
                axisLine={false}
                tickLine={false}
                className="text-xs"
              />
              <YAxis 
                domain={[80, 200]}
                axisLine={false}
                tickLine={false}
                className="text-xs"
              />
              <Tooltip 
                contentStyle={{
                  backgroundColor: 'hsl(var(--card))',
                  border: '1px solid hsl(var(--border))',
                  borderRadius: '8px'
                }}
                formatter={(value, name) => {
                  const labels = {
                    fasting: 'Fasting',
                    beforeMeal: 'Pre-meal',
                    afterMeal: 'Post-meal',
                    bedtime: 'Bedtime'
                  };
                  return [`${value} mg/dL`, labels[name as keyof typeof labels] || name];
                }}
              />
              
              {/* Target ranges */}
              <ReferenceLine y={70} stroke="#f59e0b" strokeDasharray="2 2" />
              <ReferenceLine y={100} stroke="#10b981" strokeDasharray="2 2" />
              <ReferenceLine y={180} stroke="#ef4444" strokeDasharray="2 2" />
              
              <Line 
                type="monotone" 
                dataKey="fasting" 
                stroke="#2563eb" 
                strokeWidth={2}
                dot={{ fill: "#2563eb", strokeWidth: 2, r: 4 }}
                name="fasting"
              />
              <Line 
                type="monotone" 
                dataKey="afterMeal" 
                stroke="#7c3aed" 
                strokeWidth={2}
                dot={{ fill: "#7c3aed", strokeWidth: 2, r: 4 }}
                name="afterMeal"
              />
            </LineChart>
          </ResponsiveContainer>
          
          {/* Legend */}
          <div className="flex flex-wrap gap-4 mt-2 text-sm">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-blue-600 rounded-full"></div>
              <span>Fasting Glucose</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-purple-600 rounded-full"></div>
              <span>Post-meal Glucose</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-0.5 bg-yellow-500"></div>
              <span>Low (70)</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-0.5 bg-green-500"></div>
              <span>Normal (100)</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-0.5 bg-red-500"></div>
              <span>High (180)</span>
            </div>
          </div>
        </div>

        <Separator />

        {/* Reminders Section */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <Bell className="h-5 w-5 text-primary" />
            <h3 className="text-lg font-medium">Diabetes Reminders</h3>
            <Badge variant="secondary">{reminders.filter(r => r.enabled).length} Active</Badge>
          </div>
          
          <div className="space-y-3">
            {reminders.map((reminder) => (
              <div key={reminder.id} className="flex items-start justify-between p-4 border rounded-lg min-h-[80px]">
                <div className="flex items-start gap-3 flex-1 min-w-0">
                  <div className="flex items-center gap-2 shrink-0">
                    <Clock className="h-4 w-4 text-muted-foreground" />
                    <span className="font-medium text-sm">{reminder.time}</span>
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="text-sm font-medium leading-5 mb-1">{reminder.label}</div>
                    <div className="text-xs text-muted-foreground leading-4">
                      {reminderTypes.find(t => t.value === reminder.type)?.description}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-3 shrink-0 ml-3">
                  <Switch
                    checked={reminder.enabled}
                    onCheckedChange={() => toggleReminder(reminder.id)}
                  />
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => deleteReminder(reminder.id)}
                    className="text-red-600 hover:text-red-700 hover:bg-red-50 text-sm px-3 py-1.5"
                  >
                    Delete
                  </Button>
                </div>
              </div>
            ))}
          </div>
          
          {reminders.length === 0 && (
            <div className="text-center p-6 text-muted-foreground">
              <Calendar className="h-12 w-12 mx-auto mb-2 opacity-50" />
              <p>No reminders set up yet</p>
              <p className="text-sm">Add your first diabetes monitoring reminder</p>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}