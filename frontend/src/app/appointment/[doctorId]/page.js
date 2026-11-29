"use client";
import { API_BASE_URL } from "@/lib/api";
import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { doctorsData } from "../../data/doctorsData"; // still used for doctor info

export default function AppointmentPage() {
  const params = useParams();
  const router = useRouter();
  const doctorId = params.doctorId;

  const doctor = doctorsData.find((d) => d.id === parseInt(doctorId));

  const [availableSlots, setAvailableSlots] = useState([]);
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [loading, setLoading] = useState(true);
  const [booking, setBooking] = useState(false);
  const [error, setError] = useState(null);
  const [appointmentType, setAppointmentType] = useState("consultation");
  const [notes, setNotes] = useState("");

  const token =
    typeof window !== "undefined" ? localStorage.getItem("token") : null;

  // Formatters
  const formatDate = (dateStr) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString("en-US", {
      weekday: "long",
      month: "long",
      day: "numeric",
    });
  };

  const formatTime = (timeStr) => {
    const [hours, minutes] = timeStr.split(":");
    const date = new Date();
    date.setHours(hours, minutes);
    return date.toLocaleTimeString("en-US", {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    });
  };

  // ✅ Fetch slots from backend
  useEffect(() => {
    const fetchSlots = async () => {
      setLoading(true);
      setError(null);
      try {
        const today = new Date();
        const weekStart = today.toISOString().split("T")[0];

        const res = await fetch(
          `${API_BASE_URL}/week/${doctorId}?week_start=${weekStart}`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        if (!res.ok) throw new Error("Failed to fetch slots");
        const data = await res.json();
        setAvailableSlots(data);
      } catch (err) {
        setError("Failed to fetch slots");
      } finally {
        setLoading(false);
      }
    };

    if (doctorId && token) fetchSlots();
  }, [doctorId, token]);

  // ✅ Book appointment via backend
  const handleBookAppointment = async () => {
    if (!selectedSlot) return;
    setBooking(true);
    try {
      const res = await fetch(`${API_BASE_URL}/`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          doctor_id: parseInt(doctorId),
          date: selectedSlot.date,
          start_time: selectedSlot.start_time,
          end_time: selectedSlot.end_time,
          type: appointmentType,
          note: notes,
        }),
      });

      if (!res.ok) throw new Error("Booking failed");
      const data = await res.json();

      alert(
        `✅ Appointment booked with ${doctor?.name} on ${formatDate(
          data.date
        )} at ${formatTime(data.start_time)}`
      );
      router.push("/my-appointments");
    } catch (err) {
      alert("❌ Failed to book appointment. Please try again.");
    } finally {
      setBooking(false);
    }
  };

  // Group slots by date
  const slotsByDate = availableSlots.reduce((acc, slot) => {
    if (!acc[slot.date]) acc[slot.date] = [];
    acc[slot.date].push(slot);
    return acc;
  }, {});

  // --- Render ---
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading available appointments...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-600 mb-4">Error: {error}</p>
          <button
            onClick={() => window.location.reload()}
            className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">
            Book An Appointment
          </h1>
          <p className="text-gray-600">
            Doctor: {doctor?.name} ({doctor?.specialization})
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Available Slots */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">
                Available Time Slots
              </h2>
              {Object.keys(slotsByDate).length === 0 ? (
                <p className="text-gray-500 text-center py-8">
                  No available slots for this week.
                </p>
              ) : (
                Object.entries(slotsByDate).map(([date, slots]) => (
                  <div key={date} className="mb-6">
                    <h3 className="text-lg font-medium text-gray-800 mb-3">
                      {formatDate(date)}
                    </h3>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                      {slots.map((slot, idx) => (
                        <button
                          key={idx}
                          onClick={() => setSelectedSlot(slot)}
                          className={`p-3 text-sm font-medium rounded-lg border transition-colors ${
                            selectedSlot === slot
                              ? "bg-blue-600 text-white border-blue-600"
                              : "bg-gray-50 text-gray-700 border-gray-200 hover:bg-gray-100"
                          }`}
                        >
                          {formatTime(slot.start_time)} -{" "}
                          {formatTime(slot.end_time)}
                        </button>
                      ))}
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Booking Form */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-sm p-6 sticky top-8">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">
                Appointment Details
              </h2>
              {selectedSlot ? (
                <div className="space-y-4">
                  <div className="bg-blue-50 p-4 rounded-lg">
                    <p className="text-sm font-medium text-blue-800">
                      Selected Slot
                    </p>
                    <p className="text-blue-700">{formatDate(selectedSlot.date)}</p>
                    <p className="text-blue-700">
                      {formatTime(selectedSlot.start_time)} -{" "}
                      {formatTime(selectedSlot.end_time)}
                    </p>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Appointment Type
                    </label>
                    <select
                      value={appointmentType}
                      onChange={(e) => setAppointmentType(e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="consultation">Consultation</option>
                      <option value="followup">Follow-up</option>
                      <option value="checkup">Check-up</option>
                      <option value="emergency">Emergency</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Notes (Optional)
                    </label>
                    <textarea
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      rows={3}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="Any specific concerns..."
                    />
                  </div>

                  <button
                    onClick={handleBookAppointment}
                    disabled={booking}
                    className="w-full px-4 py-2 bg-blue-600 text-white font-medium rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {booking ? "Booking..." : "Book Appointment"}
                  </button>
                </div>
              ) : (
                <p className="text-gray-500 text-center py-8">
                  Please select a time slot to continue.
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
