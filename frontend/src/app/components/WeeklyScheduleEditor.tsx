'use client'
import { useState } from "react";
import { 
  Clock, 
  Save, 
  RotateCcw, 
  Settings,
  CheckCircle,
  Calendar,
  AlertTriangle
} from "lucide-react";
import { toast } from 'sonner';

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
    monday: { dayName: "Monday", dayShort: "Mon", enabled: true, slots: generateTimeSlots() },
    tuesday: { dayName: "Tuesday", dayShort: "Tue", enabled: true, slots: generateTimeSlots() },
    wednesday: { dayName: "Wednesday", dayShort: "Wed", enabled: true, slots: generateTimeSlots() },
    thursday: { dayName: "Thursday", dayShort: "Thu", enabled: true, slots: generateTimeSlots() },
    friday: { dayName: "Friday", dayShort: "Fri", enabled: true, slots: generateTimeSlots() },
    saturday: { dayName: "Saturday", dayShort: "Sat", enabled: false, slots: generateTimeSlots().map(s => ({ ...s, available: false })) },
    sunday: { dayName: "Sunday", dayShort: "Sun", enabled: false, slots: generateTimeSlots().map(s => ({ ...s, available: false })) }
  });

  const toggleDayEnabled = (dayKey: string) => {
    setSchedule(prev => {
      const newSchedule = { ...prev };
      const currentEnabled = newSchedule[dayKey].enabled;
      newSchedule[dayKey] = {
        ...newSchedule[dayKey],
        enabled: !currentEnabled,
        slots: currentEnabled
          ? newSchedule[dayKey].slots.map(s => ({ ...s, available: false }))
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
        slots: newSchedule[dayKey].slots.map((slot, i) =>
          i === timeIndex ? { ...slot, available: !slot.available } : slot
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
        slots: newSchedule[dayKey].slots.map(s => ({ ...s, available }))
      };
      return newSchedule;
    });
    setHasChanges(true);
  };

  const handleSave = async () => {
    setIsSaving(true);
    try {
      await new Promise(r => setTimeout(r, 1500));
      setHasChanges(false);
      toast.success("Schedule saved successfully");
    } catch {
      toast.error("Failed to save schedule");
    } finally {
      setIsSaving(false);
    }
  };

  const handleReset = () => {
    setSchedule({
      monday: { dayName: "Monday", dayShort: "Mon", enabled: true, slots: generateTimeSlots() },
      tuesday: { dayName: "Tuesday", dayShort: "Tue", enabled: true, slots: generateTimeSlots() },
      wednesday: { dayName: "Wednesday", dayShort: "Wed", enabled: true, slots: generateTimeSlots() },
      thursday: { dayName: "Thursday", dayShort: "Thu", enabled: true, slots: generateTimeSlots() },
      friday: { dayName: "Friday", dayShort: "Fri", enabled: true, slots: generateTimeSlots() },
      saturday: { dayName: "Saturday", dayShort: "Sat", enabled: false, slots: generateTimeSlots().map(s => ({ ...s, available: false })) },
      sunday: { dayName: "Sunday", dayShort: "Sun", enabled: false, slots: generateTimeSlots().map(s => ({ ...s, available: false })) }
    });
    setHasChanges(false);
    toast.success("Schedule reset to default");
  };

  const getAvailableSlotsCount = (day: DaySchedule) => day.slots.filter(s => s.available).length;

  const getTotalAvailableSlots = () =>
    Object.values(schedule)
      .filter(day => day.enabled)
      .reduce((acc, day) => acc + getAvailableSlotsCount(day), 0);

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
          <span className="inline-flex items-center space-x-1 px-2 py-0.5 rounded border text-sm font-medium text-green-700 border-green-300">
            <CheckCircle className="h-3 w-3" />
            <span>{getTotalAvailableSlots()} slots available</span>
          </span>
          {hasChanges && (
            <span className="inline-flex items-center space-x-1 px-2 py-0.5 rounded border text-sm font-medium text-red-700 border-red-300">
              <AlertTriangle className="h-3 w-3" />
              <span>Unsaved changes</span>
            </span>
          )}
        </div>
      </div>

      {/* Schedule Grid */}
      <div className="border rounded-md shadow-sm bg-white">
        <div className="border-b pb-4 px-6 flex items-center space-x-2">
          <Settings className="h-5 w-5" style={{ color: '#4B7486' }} />
          <h3 className="text-lg font-semibold">Weekly Availability</h3>
        </div>
        <div className="p-6 space-y-6">

          {/* Day Controls */}
          <div className="grid grid-cols-7 gap-4">
            {dayKeys.map(dayKey => {
              const day = schedule[dayKey];
              const availableSlots = getAvailableSlotsCount(day);

              return (
                <div key={dayKey} className="space-y-3">
                  <div className="text-center space-y-2">
                    <div className="flex items-center justify-center space-x-2">
                      <input
                        type="checkbox"
                        checked={day.enabled}
                        onChange={() => toggleDayEnabled(dayKey)}
                        id={`switch-${dayKey}`}
                        className="h-5 w-9 rounded-full cursor-pointer appearance-none bg-gray-300 checked:bg-green-500 relative transition-colors"
                      />
                      <label
                        htmlFor={`switch-${dayKey}`}
                        className="font-medium text-gray-900 select-none cursor-pointer"
                      >
                        {day.dayName}
                      </label>
                    </div>

                    {day.enabled && (
                      <div className="space-y-1">
                        <span className="inline-block bg-gray-100 rounded-full px-2 py-0.5 text-xs font-medium text-gray-700">
                          {availableSlots} slots
                        </span>
                        <div className="flex space-x-1 justify-center">
                          <button
                            className="text-xs px-2 py-1 border rounded border-gray-300 hover:bg-gray-200"
                            onClick={() => selectAllSlotsForDay(dayKey, true)}
                          >
                            All
                          </button>
                          <button
                            className="text-xs px-2 py-1 border rounded border-gray-300 hover:bg-gray-200"
                            onClick={() => selectAllSlotsForDay(dayKey, false)}
                          >
                            None
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          <hr className="border-gray-200" />

          {/* Time Slot Grid */}
          <div className="space-y-2">
            <div className="flex items-center space-x-2 mb-4 text-gray-600 text-sm">
              <Clock className="h-4 w-4" />
              <span>Click on time slots to toggle availability</span>
            </div>

            <div className="grid grid-cols-8 gap-1 text-xs">
              {/* Header row */}
              <div className="p-2 font-medium text-gray-700 text-center">Time</div>
              {dayKeys.map(dayKey => (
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
                  {dayKeys.map(dayKey => {
                    const day = schedule[dayKey];
                    const slot = day.slots[timeIndex];
                    const isEnabled = day.enabled;

                    return (
                      <button
                        key={`${dayKey}-${timeIndex}`}
                        className={`p-2 rounded border transition-colors ${
                          !isEnabled
                            ? "bg-gray-100 border-gray-200 cursor-not-allowed"
                            : slot.available
                            ? "border-green-200 text-white cursor-pointer hover:opacity-80"
                            : "bg-gray-50 border-gray-200 text-gray-400 cursor-pointer hover:bg-gray-100"
                        }`}
                        style={isEnabled && slot.available ? { backgroundColor: "#A4C086" } : {}}
                        onClick={() => toggleTimeSlot(dayKey, timeIndex)}
                        disabled={!isEnabled}
                      >
                        {slot.available ? "✓" : "—"}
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
                style={{ backgroundColor: "#A4C086" }}
              />
              <span className="text-sm text-gray-600">Available</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-4 h-4 rounded border bg-gray-50" />
              <span className="text-sm text-gray-600">Unavailable</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-4 h-4 rounded border bg-gray-100" />
              <span className="text-sm text-gray-600">Day disabled</span>
            </div>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="border rounded-md shadow-sm bg-white">
        <div className="p-6 flex items-center justify-between">
          <div className="flex items-center space-x-2 text-sm text-gray-600">
            <Calendar className="h-4 w-4" />
            <span>
              {Object.values(schedule).filter(day => day.enabled).length} days enabled • {getTotalAvailableSlots()} total available slots
            </span>
          </div>

          <div className="flex space-x-3">
            <button
              className="flex items-center border border-gray-300 rounded px-4 py-2 text-gray-700 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
              onClick={handleReset}
              disabled={isSaving}
              type="button"
            >
              <RotateCcw className="mr-2 h-4 w-4" />
              Reset
            </button>

            <button
              className={`flex items-center rounded px-4 py-2 text-white disabled:opacity-50 disabled:cursor-not-allowed ${
                hasChanges ? "bg-[#4B7486]" : "bg-gray-400 cursor-not-allowed"
              }`}
              onClick={handleSave}
              disabled={!hasChanges || isSaving}
              type="button"
            >
              <Save className="mr-2 h-4 w-4" />
              {isSaving ? "Saving..." : "Save Changes"}
            </button>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="border rounded-md shadow-sm bg-white">
        <div className="border-b pb-4 px-6">
          <h3 className="text-lg font-semibold">Quick Actions</h3>
        </div>
        <div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-4">
          <button
            className="text-left border border-gray-300 rounded p-4 hover:bg-gray-100"
            onClick={() => {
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
                  slots: generateTimeSlots().map(s => ({ ...s, available: false }))
                };
              });
              setSchedule(newSchedule);
              setHasChanges(true);
            }}
            type="button"
          >
            <div className="font-medium">Standard Hours</div>
            <div className="text-xs text-gray-500">Mon-Fri, 9 AM - 5 PM</div>
          </button>

          <button
            className="text-left border border-gray-300 rounded p-4 hover:bg-gray-100"
            onClick={() => {
              const newSchedule = { ...schedule };
              Object.keys(newSchedule).forEach(dayKey => {
                if (newSchedule[dayKey].enabled) {
                  newSchedule[dayKey].slots = newSchedule[dayKey].slots.map((slot, i) => ({
                    ...slot,
                    available: i < 6
                  }));
                }
              });
              setSchedule(newSchedule);
              setHasChanges(true);
            }}
            type="button"
          >
            <div className="font-medium">Morning Only</div>
            <div className="text-xs text-gray-500">9 AM - 12 PM</div>
          </button>

          <button
            className="text-left border border-gray-300 rounded p-4 hover:bg-gray-100"
            onClick={() => {
              const newSchedule = { ...schedule };
              Object.keys(newSchedule).forEach(dayKey => {
                newSchedule[dayKey] = {
                  ...newSchedule[dayKey],
                  enabled: false,
                  slots: newSchedule[dayKey].slots.map(s => ({ ...s, available: false }))
                };
              });
              setSchedule(newSchedule);
              setHasChanges(true);
            }}
            type="button"
          >
            <div className="font-medium">Clear All</div>
            <div className="text-xs text-gray-500">Remove all availability</div>
          </button>
        </div>
      </div>
    </div>
  );
}
