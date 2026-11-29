"use client";
import { API_BASE_URL } from "@/lib/api";
import { useState } from "react";
import Dropdown from "../components/dropdown";
import { Search } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function DoctorSearchPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [specialization, setSpecialization] = useState("");
  const [location, setLocation] = useState("");
  const [filteredDoctors, setFilteredDoctors] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false)
  const handleSearch = async () => {
    setLoading(true);
    setError(""); // Clear previous errors
    try {
      // Get authentication token (adjust based on how you store it)
      const token = localStorage.getItem('token') || sessionStorage.getItem('token') || getCookie('token');
      
      if (!token) {
        throw new Error("Authentication required. Please log in.");
      }

      console.log('🔍 Searching with params:', { name: searchQuery, speciality: specialization, location });
      
      const res = await fetch(
        `${API_BASE_URL}/search_engine?name=${encodeURIComponent(searchQuery || '')}&speciality=${encodeURIComponent(specialization || '')}&location=${encodeURIComponent(location || '')}`,
        {
          method: "GET",
          credentials: 'include', // Include cookies
          headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`, // ✅ Required by your backend
          },
        }
      );

      console.log('📡 Response status:', res.status);

      if (!res.ok) {
        if (res.status === 401) {
          throw new Error("Authentication failed. Please log in again.");
        } else if (res.status === 404) {
          // ✅ Handle 404 gracefully - this is normal when no doctors found
          console.log('ℹ️ No doctors found (404 response)');
          setFilteredDoctors([]);
          setError("No doctors found matching your search criteria.");
          return;
        } else {
          const errorText = await res.text();
          console.error('❌ API Error Response:', errorText);
          throw new Error(`Failed to fetch doctors: ${res.status} ${res.statusText}`);
        }
      }

      const data = await res.json();
      console.log('📊 Received doctors:', data);
      setFilteredDoctors(data || []);
      setError(""); // Clear any previous errors on success
    } catch (err) {
      console.error('❌ Search error:', err);
      if (err.message.includes('Authentication')) {
        setError('Please log in to search for doctors');
        // Redirect to login or show auth modal
        // window.location.href = '/login'; // Uncomment if you want to redirect
      } else {
        setError(err.message);
      }
      setFilteredDoctors([]);
    } finally {
      setLoading(false);
    }
  };

  // Helper function to get cookie value
  const getCookie = (name) => {
    const value = `; ${document.cookie}`;
    const parts = value.split(`; ${name}=`);
    if (parts.length === 2) return parts.pop().split(';').shift();
    return null;
  };

  // Handle Enter key press for search
  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  return (
    <div className="font-sans">
      <div className="flex flex-col gap-4 items-center bg-[#092d13] object-fill rounded-bl-4xl rounded-br-4xl">
        <h1 className="mt-20 text-2xl font-bold mb-4 text-white shadow:xl">
          Find Great Healthcare Providers
        </h1>

        <div className="flex flex-col items-end gap-4 mb-6 md:flex-row md:gap-4">
          <div className="flex md:flex-1 gap-2 items-end">
            {/* ✅ Direct input instead of SearchBar component */}
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Search doctors by name..."
              className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
            />
            <button
              onClick={handleSearch}
              disabled={loading}
              className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-800 transition disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Search className="h-4 w-4" />
              {loading ? "Loading..." : "Search"}
            </button>
          </div>

          <Dropdown
            label="Specialization"
            value={specialization}
            onChange={setSpecialization}
            options={[{ label: "All Specializations", value: "" }]}
          />
          <Dropdown
            label="Location"
            value={location}
            onChange={setLocation}
            options={[{ label: "All Locations", value: "" }]}
          />
        </div>
      </div>

      <div className="flex flex-col mx-4 mt-8">
        <h2 className="text-lg font-semibold mb-2">{filteredDoctors.length} Results</h2>

        {loading && (
          <div className="flex justify-center items-center py-8">
            <div className="text-gray-500">Searching...</div>
          </div>
        )}

        {error && (
          <div className="flex justify-center items-center py-8">
            <div className="text-red-500 bg-red-50 px-4 py-2 rounded-lg">{error}</div>
          </div>
        )}

        {!loading && !error && filteredDoctors.length === 0 && (searchQuery || specialization || location) && (
          <div className="flex justify-center items-center py-8">
            <div className="text-gray-500">Search completed - no doctors found.</div>
          </div>
        )}

        {!loading && !error && filteredDoctors.length === 0 && !searchQuery && !specialization && !location && (
          <div className="flex justify-center items-center py-8">
            <div className="text-gray-500">Use the search bar and filters above to find doctors.</div>
          </div>
        )}

        <div className="flex flex-wrap items-center gap-2 md:grid md:grid-cols-3 md:gap-4">
          {filteredDoctors.map((doctor) => (
            <div
              key={doctor.id}
              className="bg-white w-60 h-auto rounded-xl shadow-lg p-4 hover:shadow-lg transition md:w-full"
            >
              <div className="mb-3">
                <Image
                  src={doctor.image || "/default-doctor.jpg"}
                  alt={doctor.name}
                  width={300}
                  height={100}
                  className="w-full h-40 object-cover rounded-lg"
                />
              </div>
              <h3 className="text-xl font-semibold mb-1">{doctor.name}</h3>
              <p className="text-gray-600 mb-1">
                {doctor.speciality} {doctor.experience ? `· ${doctor.experience}` : ''}
              </p>
              <p className="text-sm text-gray-500 mb-4">
                {doctor.hospital}{doctor.location ? `, ${doctor.location}` : ''}
              </p>
              <Link
                href={`/appointment/${doctor.id}`}
                className="bg-green-900 text-white px-4 py-2 rounded hover:bg-green-900/80 transition"
              >
                Book Appointment
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}