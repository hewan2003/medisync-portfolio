import { API_BASE_URL } from "@/lib/api";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Badge } from "./ui/badge";
import { Clock, MapPin, Phone, Video } from "lucide-react";
import { toast } from "sonner";
import { useState, useEffect } from "react";
import { useRouter } from 'next/navigation'

interface Appointment {
  id: string;
  patientName: string;
  patientAvatar?: string;
  time: string;
  date: string;
  type: "in-person" | "video" | "phone";
  location?: string;
  condition: string;
  duration: string;
}

interface UpcomingAppointmentProps {
  appointment?: Appointment;
}

export function UpcomingAppointment({ 
  appointment = {
    id: "1",
    patientName: "Emily Rodriguez",
    time: "2:30 PM",
    date: "Today",
    type: "video",
    condition: "Follow-up Consultation",
    duration: "30 min"
  }
}: UpcomingAppointmentProps) {
  const getTypeIcon = () => {
    switch (appointment.type) {
      case "video":
        return <Video className="h-4 w-4" />;
      case "phone":
        return <Phone className="h-4 w-4" />;
      case "in-person":
        return <MapPin className="h-4 w-4" />;
      default:
        return <Video className="h-4 w-4" />;
    }
  };

  const getTypeColor = () => {
    switch (appointment.type) {
      case "video":
        return "#4B7486";
      case "phone":
        return "#A4C086";
      case "in-person":
        return "#092D13";
      default:
        return "#4B7486";
    }
  };

  async function fetchAppointments() {
            try {
              const res = await fetch(`${API_BASE_URL}/doctor/appointments/scheduled`, {
                method: "GET",
                headers: { "Content-Type": "application/json" },
                credentials: "include", // keep if using cookie-based auth
              });
  
              if (!res.ok) throw new Error("Failed to fetch appointments");
              const data = await res.json();
              return data.appointments;
            } catch (err) {
              console.error(err);
              return [];
            }
          }
        const [showMoreAppointments, setShowMoreAppointments] = useState(true)
        const [appointments, setAppointments] = useState<any[]>([]);
        const [loading, setLoading] = useState(true);
          useEffect(() => {
          fetchAppointments().then((apps) => {
            setAppointments(apps);
            setLoading(false);
          });
        }, []);
      
      const router = useRouter();
  
      const handleJoinMeeting = async (appointmentId) => {
        try {
          console.log('appointment id: ', appointmentId)
          const res = await fetch(`${API_BASE_URL}/appointment/join-meeting/${appointmentId}`, {
            method: "GET",
            credentials: "include", // if backend uses cookies
          });
  
          if (!res.ok) throw new Error("Failed to join meeting");
  
          const data = await res.json();
  
          // Example: if backend returns a meeting URL
          if (data.meeting_url) {
            router.push(`/channel/${data.meeting_url}`)
          } else {
            console.log("Meeting joined", data);
          }
        } catch (err) {
          console.error(err);
        }
      };
      return(
      <div className="bg-white rounded-lg shadow-lg border border-gray-100 p-6 lg:p-8 mb-6 lg:mb-8 hover:shadow-xl transition-shadow">
        <div className="flex items-center justify-between mb-6">
          <p className="text-gray-900 text-lg font-semibold leading-[25px]">Next Appointment</p>
          <div className="flex items-center bg-blue-50 px-3 py-1 rounded-full">
            <svg className="w-4 h-4 mr-2" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
              <path d={"M2 8h12"} stroke="#3b82f6" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
            </svg>
            <p className="text-blue-600 text-sm font-medium leading-[25px]">Video</p>
          </div>
        </div>
  
        <div className="border-t border-gray-200 mb-6"></div>
  
        {appointments.slice(0, showMoreAppointments ? appointments.length : 1).map((app) => (
          <div key={app.id} className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div className="flex items-center">
              <div className="w-16 h-16 mr-4 flex-shrink-0 bg-gray-100 rounded-full flex items-center justify-center">
                <svg className="w-8 h-8" fill="none" preserveAspectRatio="none" viewBox="0 0 64 64">
                  <path d={"M32 0 L64 64 L0 64 Z"} stroke="#6b7280" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                </svg>
              </div>
              <div>
                <p className="text-gray-900 text-lg font-semibold leading-[25px] mb-1">{app.patient_name}</p>
                <p className="text-gray-600 text-sm font-medium leading-[25px] mb-2">{app.description}</p>
                <div className="flex items-center">
                  <svg className="w-4 h-4 mr-2 text-gray-500" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
                    <path d={"M12 8v4l3 3"} stroke="#6b7280" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                  </svg>
                  <p className="text-gray-600 text-sm font-medium leading-[25px]">{app.date} at {app.time}</p>
                </div>
              </div>
            </div>
  
            <div className="flex items-center">
              <button
                className="bg-[#F3C788] hover:bg-[#f1c378] px-6 py-3 rounded-lg shadow-md cursor-pointer transition-colors"
                onClick={() => handleJoinMeeting(app.id)}
              >
                <span className="text-gray-900 text-sm font-semibold">Join Meeting</span>
              </button>
            </div>
          </div>
        ))}
  
        <div className="border-t border-gray-200 pt-4 mt-6 flex justify-center">
          <button
            className="bg-gray-100 hover:bg-gray-200 px-8 py-3 cursor-pointer transition-colors rounded-lg border border-gray-200"
            onClick={() => setShowMoreAppointments(!showMoreAppointments)}
          >
            <span className="text-gray-700 text-sm font-medium">
              {showMoreAppointments ? "Show less appointments" : "See more appointments"}
            </span>
          </button>
        </div>
      </div>
    );} 