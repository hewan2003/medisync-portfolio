"use client";

import { useState, createContext, useContext } from "react";
import Sidebar from "./sidebar";

// 1. Create the Context
const SidebarContext = createContext();

// 2. Provider
export default function SidebarProvider({ children }) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <SidebarContext.Provider value={{ isSidebarOpen, setIsSidebarOpen }}>
      <div className="flex min-h-screen">
        {/* Main content area */}
        <main 
          className={`
            flex-1 inline-block transition-all duration-300 ease-in-out
            ${isSidebarOpen ? "mr-20" : "mr-0"}
          `}
        >
          {children}
        </main>

        {/* Sidebar component */}
        <Sidebar isOpen={isSidebarOpen} setIsOpen={setIsSidebarOpen} />
      </div>
    </SidebarContext.Provider>
  );
}

// 3. Custom Hook
export function useSidebar() {
  return useContext(SidebarContext);
}
