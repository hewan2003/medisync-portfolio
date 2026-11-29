import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Avatar, AvatarFallback } from "./ui/avatar";
import { Calendar, ChevronLeft, ChevronRight, Video, Phone, MapPin, Clock } from "lucide-react";
import { useState } from "react";
import { ImageWithFallback } from './figma/ImageWithFallback';

// Sample consultation data for calendar
const consultationData = {
  "2024-12-15": [
    {
      id: 1,
      doctor: "Dr. Emily Rodriguez",
      specialty: "Psychiatrist", 
      time: "4:00 PM",
      duration: "60 mins",
      type: "phone",
      status: "completed",
      image: "https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=150&h=150&fit=crop&crop=face"
    }
  ],
  "2024-12-18": [
    {
      id: 2,
      doctor: "Dr. Michael Chen",
      specialty: "General Practice",
      time: "10:15 AM",
      duration: "30 mins", 
      type: "video",
      status: "completed",
      image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=150&h=150&fit=crop&crop=face"
    }
  ],
  "2024-12-20": [
    {
      id: 3,
      doctor: "Dr. Sarah Johnson",
      specialty: "Cardiologist",
      time: "2:30 PM",
      duration: "45 mins",
      type: "video", 
      status: "completed",
      image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=150&h=150&fit=crop&crop=face"
    }
  ],
  "2024-12-24": [
    {
      id: 4,
      doctor: "Dr. Sarah Johnson",
      specialty: "Cardiologist",
      time: "2:30 PM",
      duration: "45 mins",
      type: "video",
      status: "upcoming",
      image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=150&h=150&fit=crop&crop=face"
    }
  ],
  "2024-12-28": [
    {
      id: 5,
      doctor: "Dr. Michael Chen", 
      specialty: "General Practice",
      time: "10:00 AM",
      duration: "30 mins",
      type: "in-person",
      status: "upcoming",
      image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=150&h=150&fit=crop&crop=face"
    }
  ],
  "2025-01-05": [
    {
      id: 6,
      doctor: "Dr. Emily Rodriguez",
      specialty: "Psychiatrist",
      time: "3:00 PM", 
      duration: "60 mins",
      type: "video",
      status: "upcoming",
      image: "https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=150&h=150&fit=crop&crop=face"
    }
  ]
};

export function ConsultationCalendar() {
  const [currentDate, setCurrentDate] = useState(new Date(2024, 11)); // December 2024
  const [selectedDate, setSelectedDate] = useState<string | null>(null);

  const getDaysInMonth = (date: Date) => {
    return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
  };

  const getFirstDayOfMonth = (date: Date) => {
    return new Date(date.getFullYear(), date.getMonth(), 1).getDay();
  };

  const formatDateKey = (year: number, month: number, day: number) => {
    return `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
  };

  const navigateMonth = (direction: 'prev' | 'next') => {
    setCurrentDate(prev => {
      const newDate = new Date(prev);
      if (direction === 'prev') {
        newDate.setMonth(prev.getMonth() - 1);
      } else {
        newDate.setMonth(prev.getMonth() + 1);
      }
      return newDate;
    });
    setSelectedDate(null);
  };

  const monthNames = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];

  const dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  const daysInMonth = getDaysInMonth(currentDate);
  const firstDay = getFirstDayOfMonth(currentDate);
  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const calendarDays = [];
  
  // Add empty cells for days before the first day of the month
  for (let i = 0; i < firstDay; i++) {
    calendarDays.push(null);
  }
  
  // Add days of the month
  for (let day = 1; day <= daysInMonth; day++) {
    calendarDays.push(day);
  }

  const selectedConsultations = selectedDate ? consultationData[selectedDate] || [] : [];

  return (
    <div className="grid gap-6 lg:grid-cols-3">
      {/* Calendar */}
      <div className="lg:col-span-2">
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center gap-2">
                <Calendar className="h-5 w-5" />
                {monthNames[month]} {year}
              </CardTitle>
              <div className="flex items-center gap-2">
                <Button variant="outline" size="sm" onClick={() => navigateMonth('prev')}>
                  <ChevronLeft className="h-4 w-4" />
                </Button>
                <Button variant="outline" size="sm" onClick={() => navigateMonth('next')}>
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            {/* Calendar Grid */}
            <div className="grid grid-cols-7 gap-1 mb-4">
              {dayNames.map(day => (
                <div key={day} className="p-3 text-center font-medium text-base text-muted-foreground">
                  {day}
                </div>
              ))}
            </div>
            
            <div className="grid grid-cols-7 gap-1">
              {calendarDays.map((day, index) => {
                if (day === null) {
                  return <div key={index} className="p-2"></div>;
                }
                
                const dateKey = formatDateKey(year, month, day);
                const hasConsultations = consultationData[dateKey];
                const isSelected = selectedDate === dateKey;
                const isToday = new Date().getDate() === day && 
                              new Date().getMonth() === month && 
                              new Date().getFullYear() === year;
                
                return (
                  <button
                    key={day}
                    onClick={() => setSelectedDate(dateKey)}
                    className={`
                      p-3 text-base rounded-lg transition-all hover:bg-muted relative min-h-12
                      ${isSelected ? 'bg-primary text-primary-foreground' : ''}
                      ${isToday ? 'ring-2 ring-primary' : ''}
                    `}
                  >
                    {day}
                    {hasConsultations && (
                      <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-blue-500 rounded-full"></div>
                    )}
                  </button>
                );
              })}
            </div>
            
            {/* Legend */}
            <div className="flex items-center justify-center gap-4 mt-4 text-base text-muted-foreground">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                <span>Has consultations</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 border-2 border-primary rounded-full"></div>
                <span>Today</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Selected Date Details */}
      <div>
        <Card>
          <CardHeader>
            <CardTitle>
              {selectedDate ? new Date(selectedDate).toLocaleDateString('en-US', { 
                weekday: 'long', 
                month: 'long', 
                day: 'numeric' 
              }) : 'Select a Date'}
            </CardTitle>
          </CardHeader>
          <CardContent>
            {selectedDate ? (
              selectedConsultations.length > 0 ? (
                <div className="space-y-4">
                  {selectedConsultations.map(consultation => (
                    <div key={consultation.id} className="border rounded-lg p-4">
                      <div className="flex items-start gap-3 mb-3">
                        <Avatar className="h-10 w-10">
                          <ImageWithFallback
                            src={consultation.image}
                            alt={consultation.doctor}
                            className="h-full w-full object-cover"
                          />
                          <AvatarFallback>
                            {consultation.doctor.split(' ').map(n => n[0]).join('')}
                          </AvatarFallback>
                        </Avatar>
                        <div className="flex-1">
                          <h4 className="font-medium">{consultation.doctor}</h4>
                          <p className="text-sm text-muted-foreground">{consultation.specialty}</p>
                        </div>
                        <Badge 
                          variant={consultation.status === "completed" ? "secondary" : "default"}
                          className={consultation.status === "completed" ? "bg-green-100 text-green-800" : ""}
                        >
                          {consultation.status}
                        </Badge>
                      </div>
                      
                      <div className="space-y-2 text-sm">
                        <div className="flex items-center gap-2">
                          <Clock className="h-4 w-4 text-muted-foreground" />
                          <span>{consultation.time} • {consultation.duration}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          {consultation.type === "video" ? (
                            <Video className="h-4 w-4 text-blue-500" />
                          ) : consultation.type === "phone" ? (
                            <Phone className="h-4 w-4 text-green-500" />
                          ) : (
                            <MapPin className="h-4 w-4 text-red-500" />
                          )}
                          <span className="capitalize">{consultation.type} consultation</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8 text-muted-foreground">
                  <Calendar className="h-12 w-12 mx-auto mb-4 opacity-50" />
                  <p>No consultations scheduled for this date</p>
                </div>
              )
            ) : (
              <div className="text-center py-8 text-muted-foreground">
                <Calendar className="h-12 w-12 mx-auto mb-4 opacity-50" />
                <p>Click on a date to view consultations</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}