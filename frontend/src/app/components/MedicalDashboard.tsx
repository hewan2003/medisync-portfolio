'use client'

import { useState } from "react";
import { PatientRecords } from "./PatientRecords";
import { PatientProfile } from "./PatientProfile";
import { DiagnosisForm } from "./DiagnosisForm";
import { AppointmentManagement } from "./AppointmentManagement";
import { PrescriptionForm } from "./PrescriptionForm";
import { Settings } from "./Settings";
import { NotificationsPanel } from "./NotificationsPanel";
import svgPaths from "../../imports/svg-9ospg313bc";
import { LogOut, Settings as SettingsIcon } from "lucide-react";

interface MedicalDashboardProps {
  stats?: any;
}

export function MedicalDashboard({ stats }: MedicalDashboardProps) {
  const [currentPage, setCurrentPage] = useState("dashboard");
  const [selectedPatientId, setSelectedPatientId] = useState<string | null>(null);
  const [showNotifications, setShowNotifications] = useState(false);

  const handleLogout = () => {
    // Add logout logic here - for now just show alert
    alert("Logout functionality would be implemented here");
  };

  // Sidebar Component - sticky and consistent across all pages
  function SidebarComponent() {
    return (
      <div className="h-screen bg-[#092d13] w-[310px] flex flex-col relative sticky top-0">
        {/* MediSync Title */}
        <div className="pt-[57px] pl-[61px] pr-4">
          <h1 className="text-white text-[24px] font-extrabold leading-[25px]">MediSync</h1>
        </div>

        {/* Navigation Items */}
        <nav className="flex-1 pt-[100px] px-0">
          {/* Dashboard */}
          <div
            className={`h-[60px] w-full cursor-pointer transition-colors flex items-center ${
              currentPage === "dashboard" 
                ? "bg-[rgba(243,199,136,0.25)]" 
                : "bg-[#092d13] hover:bg-[#0a3515]"
            }`}
            onClick={() => setCurrentPage("dashboard")}
          >
            <span className="text-white text-sm font-semibold ml-[33px]">Dashboard</span>
          </div>

          {/* Appointments */}
          <div
            className={`h-[60px] w-full cursor-pointer transition-colors flex items-center ${
              currentPage === "appointments" 
                ? "bg-[rgba(243,199,136,0.25)]" 
                : "bg-[#092d13] hover:bg-[#0a3515]"
            }`}
            onClick={() => setCurrentPage("appointments")}
          >
            <span className="text-white text-sm font-semibold ml-[33px]">Appointments</span>
          </div>

          {/* Patients */}
          <div
            className={`h-[60px] w-full cursor-pointer transition-colors flex items-center ${
              currentPage === "patients" 
                ? "bg-[rgba(243,199,136,0.25)]" 
                : "bg-[#092d13] hover:bg-[#0a3515]"
            }`}
            onClick={() => setCurrentPage("patients")}
          >
            <span className="text-white text-sm font-semibold ml-[33px]">Patients</span>
          </div>

          {/* AI Diagnosis */}
          <div
            className={`h-[60px] w-full cursor-pointer transition-colors flex items-center ${
              currentPage === "diagnosis" 
                ? "bg-[rgba(243,199,136,0.25)]" 
                : "bg-[#092d13] hover:bg-[#0a3515]"
            }`}
            onClick={() => setCurrentPage("diagnosis")}
          >
            <span className="text-white text-sm font-semibold ml-[33px]">AI Diagnosis</span>
          </div>

          {/* Prescriptions */}
          <div
            className={`h-[60px] w-full cursor-pointer transition-colors flex items-center ${
              currentPage === "prescriptions" 
                ? "bg-[rgba(243,199,136,0.25)]" 
                : "bg-[#092d13] hover:bg-[#0a3515]"
            }`}
            onClick={() => setCurrentPage("prescriptions")}
          >
            <span className="text-white text-sm font-semibold ml-[33px]">Prescriptions</span>
          </div>

          {/* Settings */}
          <div
            className={`h-[60px] w-full cursor-pointer transition-colors flex items-center ${
              currentPage === "settings" 
                ? "bg-[rgba(243,199,136,0.25)]" 
                : "bg-[#092d13] hover:bg-[#0a3515]"
            }`}
            onClick={() => setCurrentPage("settings")}
          >
            <div className="flex items-center ml-[33px]">
              <SettingsIcon className="w-4 h-4 mr-2 text-white" />
              <span className="text-white text-sm font-semibold">Settings</span>
            </div>
          </div>
        </nav>

        {/* Logout Button at bottom */}
        <div className="pb-[40px] px-4">
          <div className="w-full h-px bg-gray-600 mb-4"></div>
          <button
            onClick={handleLogout}
            className="w-full h-[60px] cursor-pointer transition-colors flex items-center justify-center bg-[#092d13] hover:bg-red-700 rounded-lg group"
          >
            <div className="flex items-center">
              <LogOut className="w-4 h-4 mr-2 text-gray-300 group-hover:text-white transition-colors" />
              <span className="text-gray-300 group-hover:text-white text-sm font-semibold transition-colors">Logout</span>
            </div>
          </button>
        </div>
      </div>
    );
  }

  // Header Component - consistent across all pages
  function HeaderComponent({ title, description }: { title: string; description: string }) {
    return (
      <div className="bg-[rgba(164,192,134,0.3)] px-12 py-8 border-b border-[#092d13]/20">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-black text-2xl font-bold leading-[25px]">RAK Medical Hospital</h1>
            <h2 className="text-black text-base font-medium mt-2">{title}</h2>
            <p className="text-black text-sm font-light mt-1">{description}</p>
          </div>
          <div className="flex items-center space-x-4">
            {/* Bell icon */}
            <button
              onClick={() => setShowNotifications(true)}
              className="p-2 hover:opacity-80 transition-opacity"
            >
              <svg className="w-6 h-6" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
                <path
                  d={svgPaths.p97f4a00}
                  stroke="black"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                />
              </svg>
            </button>
            
            {/* User icon */}
            <div className="p-2">
              <svg className="w-6 h-6" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
                <path
                  d={svgPaths.p10810a00}
                  stroke="black"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                />
              </svg>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Stats Card Component - using white/20 background
  function StatsCard({ title, value, change, iconPath }: { 
    title: string; 
    value: string; 
    change: string; 
    iconPath: string;
  }) {
    return (
      <div className="bg-white/20 backdrop-blur-sm rounded-[25px] shadow-[4px_4px_4px_0px_rgba(0,0,0,0.25)] p-6 flex-1 min-w-[280px]">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <p className="text-black text-sm font-normal leading-[25px] mb-2">{title}</p>
            <p className="text-black text-base font-medium leading-[25px] mb-3">{value}</p>
            <div className="flex items-center">
              <svg className="w-2.5 h-3 mr-2" fill="none" preserveAspectRatio="none" viewBox="0 0 10 10">
                <path
                  d={svgPaths.p2b5f9980}
                  stroke="black"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                />
              </svg>
              <p className="text-black text-xs font-light leading-[25px]">{change}</p>
            </div>
          </div>
          <div className="w-8 h-8 ml-4">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 32">
              <path
                d={iconPath}
                stroke="black"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
              />
            </svg>
          </div>
        </div>
      </div>
    );
  }

  // Next Appointment Section - using white/20 background, see more moved to bottom
  function NextAppointmentSection() {
    return (
      <div className="bg-white/20 backdrop-blur-sm border border-[#092d13] shadow-[8px_8px_4px_0px_rgba(0,0,0,0.25)] rounded-lg p-8 mb-8">
        <div className="flex items-center justify-between mb-6">
          <p className="text-black text-sm font-extralight leading-[25px]">Next Appointment</p>
          <div className="flex items-center">
            <svg className="w-4 h-4 mr-2" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
              <path d={svgPaths.p2d5ed900} stroke="black" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
            </svg>
            <p className="text-black text-sm font-medium leading-[25px]">Video</p>
          </div>
        </div>
        
        <div className="border-t border-black mb-6"></div>
        
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center">
            <div className="w-16 h-16 mr-4">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 64 64">
                <path d={svgPaths.p166f9600} stroke="black" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
              </svg>
            </div>
            <div>
              <p className="text-black text-sm font-semibold leading-[25px] mb-1">Rahmet Gudeta</p>
              <p className="text-black text-sm font-normal leading-[25px] mb-2">Follow-up consultation</p>
              <div className="flex items-center">
                <svg className="w-4 h-4 mr-2" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
                  <path d={svgPaths.p2d341f00} stroke="black" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                </svg>
                <p className="text-black text-sm font-normal leading-[25px]">Today at 11:30AM</p>
              </div>
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            <button className="bg-[#F3C788] px-6 py-3 rounded-[36px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] cursor-pointer hover:opacity-80 transition-opacity">
              <span className="text-black text-xs font-semibold">Join Meeting</span>
            </button>
          </div>
        </div>

        {/* See more button moved to bottom */}
        <div className="border-t border-black/20 pt-4">
          <div className="flex justify-center">
            <button className="bg-[#F3C788] px-8 py-2 cursor-pointer hover:opacity-80 transition-opacity rounded-lg">
              <span className="text-black text-xs font-normal">See more appointments</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  // AI Insights Section - using white/20 background, see more moved to bottom
  function AIInsightsSection() {
    return (
      <div className="bg-white/20 backdrop-blur-sm border border-[#092d13] shadow-[8px_8px_4px_0px_rgba(0,0,0,0.25)] rounded-lg p-8">
        <div className="flex items-center mb-6">
          <svg className="w-6 h-6 mr-4" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
            <path d={svgPaths.p1e8532c0} stroke="black" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          </svg>
          <p className="text-black text-sm font-light leading-[25px]">AI Insights</p>
        </div>

        <div className="border-t border-black mb-6"></div>

        <div className="flex items-start mb-8">
          <svg className="w-6 h-6 mr-4 mt-1" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
            <path d={svgPaths.p26108400} stroke="black" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          </svg>
          <div className="flex-1">
            <p className="text-black text-sm font-semibold leading-[25px] mb-1">Metformin Dose Optimization for Mr. John</p>
            <p className="text-black text-sm font-normal leading-[25px] mb-4">Treatment Optimization</p>
            
            <div className="text-black text-sm font-normal leading-[25px] mb-6">
              <p className="mb-2">Current glucose patterns suggest potential for better control with adjusted Metformin timing or dosage.</p>
              <p className="mb-2">Evidence Points:</p>
              <ul className="list-disc ml-6 space-y-1">
                <li>Post-meal glucose spikes consistently &gt;180 mg/dL</li>
                <li>Good tolerance to current dose</li>
                <li>No significant GI side effects reported</li>
              </ul>
            </div>

            <div className="flex items-start mb-8">
              <svg className="w-6 h-6 mr-4 mt-1" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
                <path d={svgPaths.p1fd3200} stroke="black" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
              </svg>
              <div className="text-black text-sm leading-[25px]">
                <p className="font-semibold mb-1">AI Recommendation:</p>
                <p className="font-normal">Consider splitting dose to 500mg with breakfast and dinner</p>
              </div>
            </div>

            <div className="flex items-center space-x-4 mb-6">
              <button className="bg-[#F3C788] px-6 py-3 rounded-[36px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] cursor-pointer hover:opacity-80 transition-opacity">
                <span className="text-black text-xs font-semibold">Schedule Follow-up</span>
              </button>
              <button className="bg-[#F3C788] px-4 py-3 rounded-[36px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] cursor-pointer hover:opacity-80 transition-opacity">
                <span className="text-black text-xs font-semibold">Ignore</span>
              </button>
            </div>
          </div>
        </div>

        {/* See more button moved to bottom */}
        <div className="border-t border-black/20 pt-4">
          <div className="flex justify-center">
            <button className="bg-[#F3C788] px-8 py-2 cursor-pointer hover:opacity-80 transition-opacity rounded-lg">
              <span className="text-black text-xs font-normal">See more AI insights</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Footer Component
  function FooterComponent() {
    return (
      <div className="bg-[#092d13] py-16 px-12 mt-16">
        <div className="flex justify-between max-w-4xl mx-auto">
          {/* Left column links */}
          <div className="space-y-4">
            <p className="text-gray-500 text-xs font-normal leading-[25px]">Dashboard</p>
            <p className="text-gray-500 text-xs font-normal leading-[25px]">Appointment</p>
            <p className="text-gray-500 text-xs font-normal leading-[25px]">Patients</p>
            <p className="text-gray-500 text-xs font-normal leading-[25px]">Profile</p>
          </div>

          {/* Right column links */}
          <div className="space-y-4">
            <p className="text-gray-500 text-xs font-normal leading-[25px]">Help Center</p>
            <p className="text-gray-500 text-xs font-normal leading-[25px]">Contact Support</p>
            <p className="text-gray-500 text-xs font-normal leading-[25px]">Privacy Policy</p>
            <p className="text-gray-500 text-xs font-normal leading-[25px]">Terms of Use</p>
          </div>
        </div>
        
        <div className="text-center mt-12">
          <p className="text-gray-500 text-xs font-medium leading-[25px]">MediSync™ ©2025</p>
        </div>
      </div>
    );
  }

  // Main Content Area for Dashboard
  function DashboardContent() {
    return (
      <div className="bg-[rgba(164,192,134,0.3)] min-h-screen flex flex-col">
        {/* Header */}
        <HeaderComponent 
          title="Doctors Dashboard" 
          description="Welcome back! Here's your medical practice overview." 
        />

        {/* Main Content */}
        <div className="flex-1 p-12">
          {/* Stats Cards */}
          <div className="flex gap-6 mb-8 flex-wrap">
            <StatsCard
              title="Total Patients"
              value="65"
              change="+12%"
              iconPath={svgPaths.p11af9900}
            />
            
            <StatsCard
              title="Today's Appointment"
              value="12"
              change="+3% from yesterday"
              iconPath={svgPaths.p35ea3d00}
            />
            
            <StatsCard
              title="Patient Satisfaction"
              value="4.8/5"
              change="+0.4% from last month"
              iconPath={svgPaths.p1e34de00}
            />
          </div>

          {/* Divider */}
          <div className="w-full h-px bg-black mb-8"></div>

          {/* Next Appointment Section */}
          <NextAppointmentSection />
          
          {/* AI Insights Section */}
          <AIInsightsSection />
        </div>
        
        {/* Footer */}
        <FooterComponent />
      </div>
    );
  }

  // Generic page wrapper for consistent theming
  function PageWrapper({ children, title, description }: { 
    children: React.ReactNode; 
    title: string; 
    description: string; 
  }) {
    return (
      <div className="bg-[rgba(164,192,134,0.3)] min-h-screen flex flex-col">
        <HeaderComponent title={title} description={description} />
        <div className="flex-1 p-12">
          <div className="bg-white/20 backdrop-blur-sm rounded-lg border border-[#092d13]/20 shadow-lg p-8">
            {children}
          </div>
        </div>
      </div>
    );
  }

  const getPageTitle = () => {
    switch (currentPage) {
      case "dashboard": return "Doctors Dashboard";
      case "patients": return "Patient Records";
      case "diagnosis": return "AI Diagnosis";
      case "prescriptions": return "Prescriptions";
      case "appointments": return "Appointments";
      case "settings": return "Settings";
      default: return "Dashboard";
    }
  };

  const getPageDescription = () => {
    switch (currentPage) {
      case "dashboard": return "Welcome back! Here's your medical practice overview.";
      case "patients": return "Manage and review patient information";
      case "diagnosis": return "AI-powered diagnostic assistance and insights";
      case "prescriptions": return "Create and manage patient prescriptions";
      case "appointments": return "Manage appointment requests and scheduled appointments";
      case "settings": return "Configure your account and system preferences";
      default: return "Welcome back! Here's your medical practice overview.";
    }
  };

  const renderPageContent = () => {
    if (selectedPatientId) {
      return (
        <PageWrapper title="Patient Profile" description="Detailed patient information and medical history">
          <PatientProfile onBack={() => setSelectedPatientId(null)} />
        </PageWrapper>
      );
    }
    
    switch (currentPage) {
      case "patients":
        return (
          <PageWrapper title={getPageTitle()} description={getPageDescription()}>
            <PatientRecords 
              onViewPatient={(patientId) => setSelectedPatientId(patientId)}
              onWriteDiagnosis={(patientId) => {
                setSelectedPatientId(patientId);
                setCurrentPage("diagnosis");
              }}
              onViewGlucoseData={(patientId) => {
                setSelectedPatientId(patientId);
              }}
            />
          </PageWrapper>
        );
      case "diagnosis":
        return (
          <PageWrapper title={getPageTitle()} description={getPageDescription()}>
            <DiagnosisForm />
          </PageWrapper>
        );
      case "prescriptions":
        return (
          <PageWrapper title={getPageTitle()} description={getPageDescription()}>
            <PrescriptionForm />
          </PageWrapper>
        );
      case "appointments":
        return (
          <PageWrapper title={getPageTitle()} description={getPageDescription()}>
            <AppointmentManagement />
          </PageWrapper>
        );
      case "settings":
        return (
          <PageWrapper title={getPageTitle()} description={getPageDescription()}>
            <Settings />
          </PageWrapper>
        );
      default:
        return <DashboardContent />;
    }
  };

  // Main layout with sticky sidebar
  return (
    <div className="bg-[#ffffff] min-h-screen flex">
      {/* Sticky Sidebar Navigation */}
      <SidebarComponent />
      
      {/* Main Content Area */}
      <div className="flex-1">
        {renderPageContent()}
      </div>

      {/* Notifications Panel */}
      {showNotifications && (
        <NotificationsPanel onClose={() => setShowNotifications(false)} />
      )}
    </div>
  );
}