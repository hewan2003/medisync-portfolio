import { API_BASE_URL } from "@/lib/api";
import { useState, useEffect } from "react";
import { useRouter } from 'next/navigation'

import  PatientRecords from "./PatientRecords";
import { PatientProfile } from "./PatientProfile";
import { AIDiagnosisChatbot } from "./AIDiagnosisChatbot";
import { CommunicationsAppointments } from "./CommunicationsAppointments";
import { Settings } from "./Settings";
import { NotificationsPanel } from "./NotificationsPanel";
import { UpcomingAppointment } from "./UpcomingAppointment";
import { NotificationCards } from "./NotificationCards";
import { AIInsights } from "./AIInsights";
import svgPaths from "../imports/svg-9ospg313bc";
import { LogOut, Menu, X, Calendar, Users, TrendingUp, Activity } from "lucide-react";

interface MedicalDashboardProps {
  stats?: any;
}

export function MedicalDashboard({ stats }: MedicalDashboardProps) {
  const [currentPage, setCurrentPage] = useState("dashboard");
  const [selectedPatientId, setSelectedPatientId] = useState<string | null>(null);
  const [showNotifications, setShowNotifications] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [showMoreAppointments, setShowMoreAppointments] = useState(false);
  const [showMoreAIInsights, setShowMoreAIInsights] = useState(false);

  const handleLogout = () => {
    // Add logout logic here - for now just show alert
    alert("Logout functionality would be implemented here");
  };

  const handlePageChange = (page: string) => {
    setCurrentPage(page);
    setSidebarOpen(false); // Close sidebar on mobile when navigating
  };

  const handleViewPatientFromAppointment = (patientName: string) => {
    // Navigate to patients page and select the patient
    setCurrentPage("patients");
    // In a real app, you'd match by patient ID rather than name
    setSelectedPatientId("patient-1"); // Mock patient ID
    setSidebarOpen(false);
  };

  const handleAvatarClick = () => {
    setCurrentPage("settings");
  };

  const getPageTitle = () => {
    switch (currentPage) {
      case "dashboard": return "Doctors Dashboard";
      case "patients": return "Patient Records";
      case "diagnosis": return "MediSync AI";
      case "communications": return "Appointments & Communications";
      case "settings": return "Settings";
      default: return "Dashboard";
    }
  };

  const getPageDescription = () => {
    switch (currentPage) {
      case "dashboard": return "Welcome back! Here's your medical practice overview.";
      case "patients": return "Manage and review patient information";
      case "diagnosis": return "AI-powered diagnostic assistance and clinical decision support";
      case "communications": return "Manage appointments, calls, and patient communications";
      case "settings": return "Configure your account and system preferences";
      default: return "Welcome back! Here's your medical practice overview.";
    }
  };

  // Mobile Navigation Overlay
  function MobileNavOverlay() {
    if (!sidebarOpen) return null;
    
    return (
      <div 
        className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
        onClick={() => setSidebarOpen(false)}
      />
    );
  }

  // Sidebar Component - responsive and collapsible
  function SidebarComponent() {
    return (
      <>
        <MobileNavOverlay />
        <div className={`
          fixed lg:sticky top-0 h-screen bg-[#092d13] w-[310px] flex flex-col z-50 transform transition-transform duration-300 ease-in-out
          ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        `}>
          {/* Mobile Close Button */}
          <div className="lg:hidden flex justify-end p-4">
            <button
              onClick={() => setSidebarOpen(false)}
              className="text-white hover:text-gray-300"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* MediSync Title */}


          {/* Navigation Items */}
          <nav className="flex-1 pt-8 lg:pt-[100px] px-4">
            {/* Dashboard */}
            <div
              className={`h-[50px] w-full cursor-pointer transition-colors flex items-center mb-2 ${
                currentPage === "dashboard" 
                  ? "bg-[#F3C788] rounded-lg shadow-sm" 
                  : "bg-[#092d13] hover:bg-[#0a3515] rounded-lg"
              }`}
              onClick={() => handlePageChange("dashboard")}
            >
              <span className={`text-sm font-semibold ml-6 lg:ml-[29px] ${
                currentPage === "dashboard" ? "text-gray-900" : "text-white"
              }`}>Dashboard</span>
            </div>

            {/* Appointments */}
            <div
              className={`h-[50px] w-full cursor-pointer transition-colors flex items-center mb-2 ${
                currentPage === "communications" 
                  ? "bg-[#F3C788] rounded-lg shadow-sm" 
                  : "bg-[#092d13] hover:bg-[#0a3515] rounded-lg"
              }`}
              onClick={() => handlePageChange("communications")}
            >
              <span className={`text-sm font-semibold ml-6 lg:ml-[29px] ${
                currentPage === "communications" ? "text-gray-900" : "text-white"
              }`}>Appointments</span>
            </div>

            {/* Patients */}
            <div
              className={`h-[50px] w-full cursor-pointer transition-colors flex items-center mb-2 ${
                currentPage === "patients" 
                  ? "bg-[#F3C788] rounded-lg shadow-sm" 
                  : "bg-[#092d13] hover:bg-[#0a3515] rounded-lg"
              }`}
              onClick={() => handlePageChange("patients")}
            >
              <span className={`text-sm font-semibold ml-6 lg:ml-[29px] ${
                currentPage === "patients" ? "text-gray-900" : "text-white"
              }`}>Patients</span>
            </div>

            {/* MediSync AI */}
            <div
              className={`h-[50px] w-full cursor-pointer transition-colors flex items-center mb-2 ${
                currentPage === "diagnosis" 
                  ? "bg-[#F3C788] rounded-lg shadow-sm" 
                  : "bg-[#092d13] hover:bg-[#0a3515] rounded-lg"
              }`}
              onClick={() => handlePageChange("diagnosis")}
            >
              <span className={`text-sm font-semibold ml-6 lg:ml-[29px] ${
                currentPage === "diagnosis" ? "text-gray-900" : "text-white"
              }`}>MediSync AI</span>
            </div>
          </nav>

          {/* Logout Button at bottom */}
          <div className="pb-6 lg:pb-[40px] px-4">
            <div className="w-full h-px bg-gray-600 mb-4"></div>
            <button
              onClick={handleLogout}
              className="w-full h-[50px] cursor-pointer transition-colors flex items-center justify-center bg-[#092d13] hover:bg-[#F3C788] rounded-lg group"
            >
              <div className="flex items-center">
                <LogOut className="w-4 h-4 mr-2 text-gray-300 group-hover:text-gray-900 transition-colors" />
                <span className="text-gray-300 group-hover:text-gray-900 text-sm font-semibold transition-colors">Logout</span>
              </div>
            </button>
          </div>
        </div>
      </>
    );
  }

  // Header Component - responsive
  function HeaderComponent({ title, description }: { title: string; description: string }) {
    return (
      <div className="bg-white px-6 sm:px-8 lg:px-12 py-6 lg:py-8 border-b border-gray-200 shadow-sm">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3 lg:gap-0 lg:block">
            {/* Mobile menu button */}
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <Menu className="w-6 h-6 text-gray-700" />
            </button>
            
            <div>
              <h1 className="text-gray-900 text-lg sm:text-xl lg:text-2xl font-bold leading-tight">RAK Medical Hospital</h1>
              <h2 className="text-gray-700 text-sm sm:text-base font-semibold mt-1 lg:mt-2">{title}</h2>
              <p className="text-gray-600 text-xs sm:text-sm font-normal mt-0.5 lg:mt-1 hidden sm:block">{description}</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-2 lg:space-x-4">
            {/* Bell icon */}
            <button
              onClick={() => setShowNotifications(true)}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <svg className="w-5 h-5 lg:w-6 lg:h-6" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
                <path
                  d={svgPaths.p97f4a00}
                  stroke="#374151"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                />
              </svg>
            </button>
            
            {/* User icon - Now clickable for settings */}
            <button 
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              onClick={handleAvatarClick}
            >
              <svg className="w-5 h-5 lg:w-6 lg:h-6" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
                <path
                  d={svgPaths.p10810a00}
                  stroke="#374151"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Stats Card Component - responsive
  function StatsCard({ title, value, change, IconComponent }: { 
    title: string; 
    value: string; 
    change: string; 
    IconComponent: React.ComponentType<{ className?: string }>;
  }) {
    return (
      <div className="bg-white rounded-lg shadow-lg border border-gray-100 p-6 flex-1 min-w-[280px] hover:shadow-xl transition-shadow">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <p className="text-gray-600 text-sm font-medium leading-[25px] mb-2">{title}</p>
            <p className="text-gray-900 text-2xl font-bold leading-[25px] mb-3">{value}</p>
            <div className="flex items-center">
              <svg className="w-4 h-4 mr-2 text-green-600" fill="none" preserveAspectRatio="none" viewBox="0 0 10 10">
                <path
                  d={svgPaths.p2b5f9980}
                  stroke="#16a34a"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                />
              </svg>
              <p className="text-gray-600 text-sm font-medium leading-[25px]">{change}</p>
            </div>
          </div>
          <div className="w-12 h-12 ml-4 bg-blue-50 rounded-lg flex items-center justify-center">
            <IconComponent className="w-6 h-6 text-blue-600" />
          </div>
        </div>
      </div>
    );
  }

  // Next Appointment Section - responsive
  function NextAppointmentSection() {
    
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
        const res = await fetch(`${API_BASE_URL}/join-meeting/${appointmentId}`, {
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
  );}  // AI Insights Section - responsive
  function AIInsightsSection() {
    return (
      <div className="bg-white rounded-lg shadow-lg border border-gray-100 p-6 lg:p-8 hover:shadow-xl transition-shadow">
        <div className="flex items-center mb-6">
          <div className="w-10 h-10 mr-4 bg-purple-50 rounded-lg flex items-center justify-center">
            <svg className="w-6 h-6" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
              <path d={svgPaths.p1e8532c0} stroke="#8b5cf6" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
            </svg>
          </div>
          <p className="text-gray-900 text-lg font-semibold leading-[25px]">AI Insights</p>
        </div>

        <div className="border-t border-gray-200 mb-6"></div>

        <div className="flex flex-col lg:flex-row lg:items-start mb-8">
          <div className="w-8 h-8 mr-4 mb-3 lg:mb-0 lg:mt-1 bg-blue-50 rounded-lg flex items-center justify-center flex-shrink-0">
            <svg className="w-5 h-5" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
              <path d={svgPaths.p26108400} stroke="#3b82f6" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
            </svg>
          </div>
          <div className="flex-1">
            <p className="text-gray-900 text-lg font-semibold leading-[25px] mb-1">Metformin Dose Optimization for Mr. John</p>
            <p className="text-blue-600 text-sm font-medium leading-[25px] mb-4 bg-blue-50 px-3 py-1 rounded-full inline-block">Treatment Optimization</p>
            
            <div className="text-gray-700 text-sm font-normal leading-relaxed mb-6 bg-gray-50 p-4 rounded-lg">
              <p className="mb-3">Current glucose patterns suggest potential for better control with adjusted Metformin timing or dosage.</p>
              <p className="mb-2 font-medium">Evidence Points:</p>
              <ul className="list-disc ml-6 space-y-1">
                <li>Post-meal glucose spikes consistently &gt;180 mg/dL</li>
                <li>Good tolerance to current dose</li>
                <li>No significant GI side effects reported</li>
              </ul>
            </div>

            <div className="flex flex-col lg:flex-row lg:items-start mb-6 bg-green-50 p-4 rounded-lg">
              <div className="w-8 h-8 mr-4 mb-2 lg:mb-0 lg:mt-1 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <svg className="w-5 h-5" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
                  <path d={svgPaths.p1fd3200} stroke="#16a34a" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                </svg>
              </div>
              <div className="text-gray-700 text-sm leading-relaxed">
                <p className="font-semibold mb-1 text-green-800">AI Recommendation:</p>
                <p className="font-normal">Consider splitting dose to 500mg with breakfast and dinner</p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 mb-6">
              <button className="bg-[#F3C788] hover:bg-[#f1c378] px-6 py-3 rounded-lg shadow-md cursor-pointer transition-colors">
                <span className="text-gray-900 text-sm font-semibold">Schedule Follow-up</span>
              </button>
              <button className="bg-gray-100 hover:bg-gray-200 px-6 py-3 rounded-lg border border-gray-200 cursor-pointer transition-colors">
                <span className="text-gray-700 text-sm font-semibold">Ignore</span>
              </button>
            </div>
          </div>
        </div>

        {/* Show more AI insights when expanded */}
        {showMoreAIInsights && (
          <div className="space-y-8 mt-6">
            {/* Additional AI Insight 1 */}
            <div className="flex flex-col lg:flex-row lg:items-start mb-8 p-4 bg-gray-50 rounded-lg">
              <div className="w-8 h-8 mr-4 mb-3 lg:mb-0 lg:mt-1 bg-red-50 rounded-lg flex items-center justify-center flex-shrink-0">
                <svg className="w-5 h-5" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
                  <path d={svgPaths.p26108400} stroke="#ef4444" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                </svg>
              </div>
              <div className="flex-1">
                <p className="text-gray-900 text-lg font-semibold leading-[25px] mb-1">Blood Pressure Pattern Analysis for Mrs. Anderson</p>
                <p className="text-red-600 text-sm font-medium leading-[25px] mb-4 bg-red-50 px-3 py-1 rounded-full inline-block">Cardiovascular Management</p>
                
                <div className="text-gray-700 text-sm font-normal leading-relaxed mb-6 bg-white p-4 rounded-lg border border-gray-200">
                  <p className="mb-3">Recent blood pressure readings show consistent elevation in evening measurements compared to morning readings.</p>
                  <p className="mb-2 font-medium">Analysis indicates:</p>
                  <ul className="list-disc ml-6 space-y-1">
                    <li>Evening BP averaging 145/92 vs morning 128/78</li>
                    <li>Stress correlation with evening elevation</li>
                    <li>Good medication compliance reported</li>
                  </ul>
                </div>

                <div className="flex flex-col lg:flex-row lg:items-start mb-6 bg-orange-50 p-4 rounded-lg">
                  <div className="w-8 h-8 mr-4 mb-2 lg:mb-0 lg:mt-1 bg-orange-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <svg className="w-5 h-5" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
                      <path d={svgPaths.p1fd3200} stroke="#f97316" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                    </svg>
                  </div>
                  <div className="text-gray-700 text-sm leading-relaxed">
                    <p className="font-semibold mb-1 text-orange-800">AI Recommendation:</p>
                    <p className="font-normal">Consider adjusting medication timing to twice daily dosing with evening dose</p>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 mb-6">
                  <button className="bg-[#F3C788] hover:bg-[#f1c378] px-6 py-3 rounded-lg shadow-md cursor-pointer transition-colors">
                    <span className="text-gray-900 text-sm font-semibold">Review Patient</span>
                  </button>
                  <button className="bg-gray-100 hover:bg-gray-200 px-6 py-3 rounded-lg border border-gray-200 cursor-pointer transition-colors">
                    <span className="text-gray-700 text-sm font-semibold">Dismiss</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Additional AI Insight 2 */}
            <div className="flex flex-col lg:flex-row lg:items-start mb-8 p-4 bg-gray-50 rounded-lg">
              <div className="w-8 h-8 mr-4 mb-3 lg:mb-0 lg:mt-1 bg-yellow-50 rounded-lg flex items-center justify-center flex-shrink-0">
                <svg className="w-5 h-5" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
                  <path d={svgPaths.p26108400} stroke="#eab308" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                </svg>
              </div>
              <div className="flex-1">
                <p className="text-gray-900 text-lg font-semibold leading-[25px] mb-1">Lab Results Trending Alert for Mr. Chen</p>
                <p className="text-yellow-600 text-sm font-medium leading-[25px] mb-4 bg-yellow-50 px-3 py-1 rounded-full inline-block">Laboratory Monitoring</p>
                
                <div className="text-gray-700 text-sm font-normal leading-relaxed mb-6 bg-white p-4 rounded-lg border border-gray-200">
                  <p className="mb-3">Three-month trend analysis of kidney function tests shows gradual decline in eGFR values.</p>
                  <p className="mb-2 font-medium">Key findings:</p>
                  <ul className="list-disc ml-6 space-y-1">
                    <li>eGFR decreased from 68 to 58 mL/min/1.73m²</li>
                    <li>Creatinine increased from 1.2 to 1.4 mg/dL</li>
                    <li>Patient on ACE inhibitor therapy</li>
                  </ul>
                </div>

                <div className="flex flex-col lg:flex-row lg:items-start mb-6 bg-purple-50 p-4 rounded-lg">
                  <div className="w-8 h-8 mr-4 mb-2 lg:mb-0 lg:mt-1 bg-purple-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <svg className="w-5 h-5" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
                      <path d={svgPaths.p1fd3200} stroke="#8b5cf6" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                    </svg>
                  </div>
                  <div className="text-gray-700 text-sm leading-relaxed">
                    <p className="font-semibold mb-1 text-purple-800">AI Recommendation:</p>
                    <p className="font-normal">Consider nephrology referral and medication review for kidney protection</p>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 mb-6">
                  <button className="bg-[#F3C788] hover:bg-[#f1c378] px-6 py-3 rounded-lg shadow-md cursor-pointer transition-colors">
                    <span className="text-gray-900 text-sm font-semibold">Order Follow-up</span>
                  </button>
                  <button className="bg-gray-100 hover:bg-gray-200 px-6 py-3 rounded-lg border border-gray-200 cursor-pointer transition-colors">
                    <span className="text-gray-700 text-sm font-semibold">Dismiss</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* See more button moved to bottom */}
        <div className="border-t border-gray-200 pt-4 mt-6">
          <div className="flex justify-center">
            <button 
              className="bg-gray-100 hover:bg-gray-200 px-8 py-3 cursor-pointer transition-colors rounded-lg border border-gray-200"
              onClick={() => setShowMoreAIInsights(!showMoreAIInsights)}
            >
              <span className="text-gray-700 text-sm font-medium">
                {showMoreAIInsights ? "Show less AI insights" : "See more AI insights"}
              </span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Main Return
  return (
    <div className="flex h-screen overflow-hidden bg-gray-50">
      <SidebarComponent />
      
      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        <HeaderComponent title={getPageTitle()} description={getPageDescription()} />
        
        {/* Page Content - Responsive with proper padding */}
        <div className="flex-1 overflow-y-auto bg-gray-50">
          {currentPage === "dashboard" && (
            <div className="px-6 sm:px-8 lg:px-12 py-8">
              {/* Dashboard Stats */}
              <div className="flex flex-wrap gap-6 mb-8 overflow-x-auto">
                <StatsCard
                  title="Today's Appointments"
                  value="8"
                  change="2 more than yesterday"
                  IconComponent={Calendar}
                />
                <StatsCard
                  title="Total Patients"
                  value="1,247"
                  change="12 new this week"
                  IconComponent={Users}
                />
              </div>

              {/* Dashboard Components - Responsive Layout */}
              <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
                <div className="space-y-6">
                  <UpcomingAppointment />
                  <NotificationCards onViewPatient={handleViewPatientFromAppointment} />
                </div>
                <AIInsights />
              </div>
            </div>
          )}
          
          {currentPage === "patients" && (
            <div className="h-full px-6 sm:px-8 lg:px-12 py-8">
              {selectedPatientId ? (
                <PatientProfile 
                  patientId={selectedPatientId} 
                  onBack={() => setSelectedPatientId(null)} 
                />
              ) : (
                <PatientRecords onViewPatient={setSelectedPatientId} />
              )}
            </div>
          )}
          
          {currentPage === "diagnosis" && (
            <div className="h-full px-6 sm:px-8 lg:px-12 py-8">
              <AIDiagnosisChatbot />
            </div>
          )}
          
          {currentPage === "communications" && (
            <div className="h-full px-6 sm:px-8 lg:px-12 py-8">
              <CommunicationsAppointments onViewPatientDetails={handleViewPatientFromAppointment} />
            </div>
          )}
          
          {currentPage === "settings" && (
            <div className="h-full px-6 sm:px-8 lg:px-12 py-8">
              <Settings />
            </div>
          )}
        </div>
      </div>
      
      {/* Notifications Modal */}
      {showNotifications && (
        <NotificationsPanel onClose={() => setShowNotifications(false)} />
      )}
    </div>
  );
}