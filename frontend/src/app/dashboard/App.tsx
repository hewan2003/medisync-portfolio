import { useState } from "react";
import { SidebarProvider } from "./components/ui/sidebar";
import AppSidebar from "./components/AppSidebar";
import AppHeader from "./components/AppHeader";
import { PageRouter } from "./components/PageRouter";
import { NavigationPage } from "./components/NavigationConfig";

function AppContent() {
  const [currentPage, setCurrentPage] = useState<NavigationPage>("dashboard");

  const handleLogout = () => {
    // In a real app, this would handle actual logout logic
    alert("Logout functionality would be implemented here");
  };

  return (
    <div className="relative min-h-screen w-full">
      <AppSidebar 
        currentPage={currentPage}
        onPageChange={setCurrentPage}
        onLogout={handleLogout}
      />
      
      <main className="w-full min-h-screen">
        <AppHeader />
        <div className="p-3 sm:p-4 lg:p-6">
          <PageRouter currentPage={currentPage} />
        </div>
      </main>
    </div>
  );
}

export default function App() {
  return (
    <SidebarProvider>
      <AppContent />
    </SidebarProvider>
  );
}