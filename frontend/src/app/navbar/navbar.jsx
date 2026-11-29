"use client";
import { API_BASE_URL } from "@/lib/api";

import Link from "next/link";
import { useState, useEffect } from "react";
import { MessageSquare } from "lucide-react";
import { useSidebar } from "../components/sidebar-provider.jsx";

export default function NavBar() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [role, setRole] = useState(null); // NEW: store role
  const [loading, setLoading] = useState(true);
  const { isSidebarOpen, setIsSidebarOpen } = useSidebar();

  useEffect(() => {
    checkAuthStatus();
  }, []);

  useEffect(() => {
    const handleVisibilityChange = () => {
      if (!document.hidden) {
        checkAuthStatus();
      }
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);
    return () => {
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, []);

  const checkAuthStatus = async () => {
    try {
      const response = await fetch(
        `${API_BASE_URL}/auth/me`,
        {
          method: "GET",
          credentials: "include", // include cookies
        }
      );

      if (response.ok) {
        const data = await response.json();
        setIsLoggedIn(data.authenticated);
        setRole(data.role); // backend gives "doctor" or "user"
      } else {
        setIsLoggedIn(false);
        setRole(null);
      }
    } catch (error) {
      console.error("Auth check failed:", error);
      setIsLoggedIn(false);
      setRole(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <nav className="w-full bg-white shadow-md fixed top-0 z-50 font-sans">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
        {/* Logo */}
        <Link href="/" className="text-2xl font-bold text-gray-800">
          MediSync
        </Link>

        {/* Links */}
        <div className="flex space-x-2 md:space-x-8 text-gray-700 font-medium">
          {/* Only show Search for patients */}
          {role === "user" && (
            <Link
              href={isLoggedIn ? "/search" : "/signup"}
              className="hover:text-[#a4c086] transition"
            >
              Search
            </Link>
          )}
        </div>

        {/* Right Side */}
        <div className="flex items-center space-x-4">
          {/* Chat Toggle */}
          <button
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className="p-2 rounded-full hover:bg-gray-100 transition"
          >
            <MessageSquare className="w-6 h-6 text-orange-700" />
          </button>

          {loading ? (
            <div className="w-20 h-8 bg-gray-200 rounded-2xl animate-pulse"></div>
          ) : !isLoggedIn ? (
            <Link
              href="/signup"
              className="px-5 py-2 rounded-2xl font-semibold bg-[#a4c086] text-orange-700 hover:opacity-90 transition"
            >
              Sign Up
            </Link>
          ) : (
            <Link
              href={role === "doctor" ? "/DoctorFinal" : "/dashboard"}
              className="px-5 py-2 rounded-2xl font-semibold bg-orange-700 text-white hover:opacity-90 transition"
            >
              Dashboard
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
}
