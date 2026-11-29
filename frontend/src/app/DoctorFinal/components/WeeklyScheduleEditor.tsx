import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Switch } from "./ui/switch";
import { Label } from "./ui/label";
import { Separator } from "./ui/separator";
import { 
  Clock, 
  Save, 
  RotateCcw, 
  Settings,
  CheckCircle,
  Calendar,
  AlertTriangle
} from "lucide-react";
import { toast } from "sonner";

interface TimeSlot {
  time: string;
  available: boolean;
}

interface DaySchedule {
  dayName: string;
  dayShort: string;
  enabled: boolean;
  slots: TimeSlot[];
}

interface WeeklySchedule {
  [key: string]: DaySchedule;
}

export function WeeklyScheduleEditor() {
  const [isSaving, setIsSaving] = useState(false);
  const [hasChanges, setHasChanges] = useState(false);

  // Time slots from 9 AM to 5 PM (30-minute intervals)
  const generateTimeSlots = (): TimeSlot[] => {
    const slots: TimeSlot[] = [];
    for (let hour = 9; hour < 17; hour++) {
      for (let minute = 0; minute < 60; minute += 30) {
        const time = `${hour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}`;
        slots.push({ time, available: true });
      }
    }
    return slots;
  };

  const [schedule, setSchedule] = useState<WeeklySchedule>({
    monday: {
      dayName: "Monday",
      dayShort: "Mon",
      enabled: true,
      slots: generateTimeSlots()
    },
    tuesday: {
      dayName: "Tuesday", 
      dayShort: "Tue",
      enabled: true,
      slots: generateTimeSlots()
    },
    wednesday: {
      dayName: "Wednesday",
      dayShort: "Wed", 
      enabled: true,
      slots: generateTimeSlots()
    },
    thursday: {
      dayName: "Thursday",
      dayShort: "Thu",
      enabled: true,
      slots: generateTimeSlots()
    },
    friday: {
      dayName: "Friday",
      dayShort: "Fri",
      enabled: true,
      slots: generateTimeSlots()
    },
    saturday: {
      dayName: "Saturday",
      dayShort: "Sat",
      enabled: false,
      slots: generateTimeSlots().map(slot => ({ ...slot, available: false }))
    },
    sunday: {
      dayName: "Sunday",
      dayShort: "Sun",
      enabled: false,
      slots: generateTimeSlots().map(slot => ({ ...slot, available: false }))
    }
  });

  const toggleDayEnabled = (dayKey: string) => {
    setSchedule(prev => {
      const newSchedule = { ...prev };
      newSchedule[dayKey] = {
        ...newSchedule[dayKey],
        enabled: !newSchedule[dayKey].enabled,
        slots: newSchedule[dayKey].enabled 
          ? newSchedule[dayKey].slots.map(slot => ({ ...slot, available: false }))
          : generateTimeSlots()
      };
      return newSchedule;
    });
    setHasChanges(true);
  };

  const toggleTimeSlot = (dayKey: string, timeIndex: number) => {
    if (!schedule[dayKey].enabled) return;
    
    setSchedule(prev => {
      const newSchedule = { ...prev };
      newSchedule[dayKey] = {
        ...newSchedule[dayKey],
        slots: newSchedule[dayKey].slots.map((slot, index) => 
          index === timeIndex ? { ...slot, available: !slot.available } : slot
        )
      };
      return newSchedule;
    });
    setHasChanges(true);
  };

  const selectAllSlotsForDay = (dayKey: string, available: boolean) => {
    if (!schedule[dayKey].enabled) return;
    
    setSchedule(prev => {
      const newSchedule = { ...prev };
      newSchedule[dayKey] = {
        ...newSchedule[dayKey],
        slots: newSchedule[dayKey].slots.map(slot => ({ ...slot, available }))
      };
      return newSchedule;
    });
    setHasChanges(true);
  };

  const handleSave = async () => {
    setIsSaving(true);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      setHasChanges(false);
      toast.success("Schedule saved successfully");
    } catch (error) {
      toast.error("Failed to save schedule");
    } finally {
      setIsSaving(false);
    }
  };

  const handleReset = () => {
    setSchedule({
      monday: {
        dayName: "Monday",
        dayShort: "Mon",
        enabled: true,
        slots: generateTimeSlots()
      },
      tuesday: {
        dayName: "Tuesday", 
        dayShort: "Tue",
        enabled: true,
        slots: generateTimeSlots()
      },
      wednesday: {
        dayName: "Wednesday",
        dayShort: "Wed", 
        enabled: true,
        slots: generateTimeSlots()
      },
      thursday: {
        dayName: "Thursday",
        dayShort: "Thu",
        enabled: true,
        slots: generateTimeSlots()
      },
      friday: {
        dayName: "Friday",
        dayShort: "Fri",
        enabled: true,
        slots: generateTimeSlots()
      },
      saturday: {
        dayName: "Saturday",
        dayShort: "Sat",
        enabled: false,
        slots: generateTimeSlots().map(slot => ({ ...slot, available: false }))
      },
      sunday: {
        dayName: "Sunday",
        dayShort: "Sun",
        enabled: false,
        slots: generateTimeSlots().map(slot => ({ ...slot, available: false }))
      }
    });
    setHasChanges(false);
    toast.success("Schedule reset to default");
  };

  const getAvailableSlotsCount = (day: DaySchedule) => {
    return day.slots.filter(slot => slot.available).length;
  };

  const getTotalAvailableSlots = () => {
    return Object.values(schedule)
      .filter(day => day.enabled)
      .reduce((total, day) => total + getAvailableSlotsCount(day), 0);
  };

  const dayKeys = Object.keys(schedule);
  const timeSlots = schedule.monday.slots;

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <h2 className="text-xl font-semibold text-gray-900">Weekly Schedule Editor</h2>
          <p className="text-sm text-gray-600">
            Set your availability for each day of the week. Click time slots to toggle availability.
          </p>
        </div>
        
        <div className="flex items-center space-x-2">
          <Badge variant="outline" className="flex items-center space-x-1">
            <CheckCircle className="h-3 w-3" />
            <span>{getTotalAvailableSlots()} slots available</span>
          </Badge>
          {hasChanges && (
            <Badge variant="destructive" className="flex items-center space-x-1">
              <AlertTriangle className="h-3 w-3" />
              <span>Unsaved changes</span>
            </Badge>
          )}
        </div>
      </div>

      {/* Schedule Grid */}
      <Card className="border-0 shadow-sm">
        <CardHeader className="pb-4">
          <CardTitle className="flex items-center space-x-2">
            <Settings className="h-5 w-5" style={{ color: '#4B7486' }} />
            <span>Weekly Availability</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {/* Day Controls */}
            <div className="grid grid-cols-7 gap-4">
              {dayKeys.map((dayKey) => {
                const day = schedule[dayKey];
                const availableSlots = getAvailableSlotsCount(day);
                
                return (
                  <div key={dayKey} className="space-y-3">
                    <div className="text-center space-y-2">
                      <div className="flex items-center justify-center space-x-2">
                        <Switch
                          checked={day.enabled}
                          onCheckedChange={() => toggleDayEnabled(dayKey)}
                        />
                        <Label className="font-medium text-gray-900">
                          {day.dayName}
                        </Label>
                      </div>
                      
                      {day.enabled && (
                        <div className="space-y-1">
                          <Badge 
                            variant="secondary" 
                            className="text-xs"
                          >
                            {availableSlots} slots
                          </Badge>
                          <div className="flex space-x-1">
                            <Button
                              variant="outline"
                              size="sm"
                              className="text-xs px-2 py-1 h-auto"
                              onClick={() => selectAllSlotsForDay(dayKey, true)}
                            >
                              All
                            </Button>
                            <Button
                              variant="outline"
                              size="sm"
                              className="text-xs px-2 py-1 h-auto"
                              onClick={() => selectAllSlotsForDay(dayKey, false)}
                            >
                              None
                            </Button>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            <Separator />

            {/* Time Slot Grid */}
            <div className="space-y-2">
              <div className="flex items-center space-x-2 mb-4">
                <Clock className="h-4 w-4 text-gray-500" />
                <span className="text-sm text-gray-600">
                  Click on time slots to toggle availability
                </span>
              </div>
              
              <div className="grid grid-cols-8 gap-1 text-xs">
                {/* Header row */}
                <div className="p-2 font-medium text-gray-700 text-center">Time</div>
                {dayKeys.map((dayKey) => (
                  <div key={dayKey} className="p-2 font-medium text-gray-700 text-center">
                    {schedule[dayKey].dayShort}
                  </div>
                ))}

                {/* Time slot rows */}
                {timeSlots.map((_, timeIndex) => (
                  <div key={timeIndex} className="contents">
                    <div className="p-2 text-gray-600 text-center font-medium border-r">
                      {timeSlots[timeIndex].time}
                    </div>
                    {dayKeys.map((dayKey) => {
                      const day = schedule[dayKey];
                      const slot = day.slots[timeIndex];
                      const isEnabled = day.enabled;
                      
                      return (
                        <button
                          key={`${dayKey}-${timeIndex}`}
                          className={`p-2 rounded border transition-colors ${
                            !isEnabled
                              ? 'bg-gray-100 border-gray-200 cursor-not-allowed'
                              : slot.available
                              ? 'border-green-200 text-white cursor-pointer hover:opacity-80'
                              : 'bg-gray-50 border-gray-200 text-gray-400 cursor-pointer hover:bg-gray-100'
                          }`}
                          style={
                            isEnabled && slot.available 
                              ? { backgroundColor: '#A4C086' }
                              : {}
                          }
                          onClick={() => toggleTimeSlot(dayKey, timeIndex)}
                          disabled={!isEnabled}
                        >
                          {slot.available ? '✓' : '—'}
                        </button>
                      );
                    })}
                  </div>
                ))}
              </div>
            </div>

            {/* Legend */}
            <div className="flex items-center justify-center space-x-6 pt-4 border-t border-gray-100">
              <div className="flex items-center space-x-2">
                <div 
                  className="w-4 h-4 rounded border"
                  style={{ backgroundColor: '#A4C086' }}
                ></div>
                <span className="text-sm text-gray-600">Available</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-4 h-4 rounded border bg-gray-50"></div>
                <span className="text-sm text-gray-600">Unavailable</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-4 h-4 rounded border bg-gray-100"></div>
                <span className="text-sm text-gray-600">Day disabled</span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Action Buttons */}
      <Card className="border-0 shadow-sm">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2 text-sm text-gray-600">
              <Calendar className="h-4 w-4" />
              <span>
                {Object.values(schedule).filter(day => day.enabled).length} days enabled • {getTotalAvailableSlots()} total available slots
              </span>
            </div>
            
            <div className="flex space-x-3">
              <Button
                variant="outline"
                onClick={handleReset}
                disabled={isSaving}
              >
                <RotateCcw className="mr-2 h-4 w-4" />
                Reset
              </Button>
              
              <Button
                onClick={handleSave}
                disabled={!hasChanges || isSaving}
                style={{ backgroundColor: hasChanges ? '#4B7486' : undefined }}
              >
                <Save className="mr-2 h-4 w-4" />
                {isSaving ? "Saving..." : "Save Changes"}
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <Card className="border-0 shadow-sm">
        <CardHeader className="pb-4">
          <CardTitle className="text-lg">Quick Actions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Button
              variant="outline"
              className="justify-start h-auto p-4"
              onClick={() => {
                // Set typical business hours (9 AM - 5 PM, Mon-Fri)
                const newSchedule = { ...schedule };
                ['monday', 'tuesday', 'wednesday', 'thursday', 'friday'].forEach(day => {
                  newSchedule[day] = {
                    ...newSchedule[day],
                    enabled: true,
                    slots: generateTimeSlots()
                  };
                });
                ['saturday', 'sunday'].forEach(day => {
                  newSchedule[day] = {
                    ...newSchedule[day],
                    enabled: false,
                    slots: generateTimeSlots().map(slot => ({ ...slot, available: false }))
                  };
                });
                setSchedule(newSchedule);
                setHasChanges(true);
              }}
            >
              <div className="text-left">
                <div className="font-medium">Standard Hours</div>
                <div className="text-xs text-gray-500">Mon-Fri, 9 AM - 5 PM</div>
              </div>
            </Button>

            <Button
              variant="outline"
              className="justify-start h-auto p-4"
              onClick={() => {
                // Set morning hours only (9 AM - 12 PM)
                const newSchedule = { ...schedule };
                Object.keys(newSchedule).forEach(dayKey => {
                  if (newSchedule[dayKey].enabled) {
                    newSchedule[dayKey].slots = newSchedule[dayKey].slots.map((slot, index) => ({
                      ...slot,
                      available: index < 6 // First 6 slots (9 AM - 12 PM)
                    }));
                  }
                });
                setSchedule(newSchedule);
                setHasChanges(true);
              }}
            >
              <div className="text-left">
                <div className="font-medium">Morning Only</div>
                <div className="text-xs text-gray-500">9 AM - 12 PM</div>
              </div>
            </Button>

            <Button
              variant="outline"
              className="justify-start h-auto p-4"
              onClick={() => {
                // Clear all availability
                const newSchedule = { ...schedule };
                Object.keys(newSchedule).forEach(dayKey => {
                  newSchedule[dayKey] = {
                    ...newSchedule[dayKey],
                    enabled: false,
                    slots: newSchedule[dayKey].slots.map(slot => ({ ...slot, available: false }))
                  };
                });
                setSchedule(newSchedule);
                setHasChanges(true);
              }}
            >
              <div className="text-left">
                <div className="font-medium">Clear All</div>
                <div className="text-xs text-gray-500">Remove all availability</div>
              </div>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}