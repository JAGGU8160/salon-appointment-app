import { ArrowLeft, Calendar, Clock } from 'lucide-react';
import { Screen } from '../App';
import { useEffect, useState } from 'react';
import { getUserAppointments } from "../api";

interface MyAppointmentsProps {
  onNavigate: (screen: Screen) => void;
}

type AppointmentStatus = "Approved" | "Pending" | "Denied";

interface Appointment {
  _id: string;
  service: string;
  date: string;
  time: string;
  paymentMode?: string;
  status: AppointmentStatus;
}

const statusColors = {
  Approved: { bg: "#10B981", text: "Approved" },
  Pending: { bg: "#7A3EF5", text: "Pending" },
  Denied: { bg: "#EF4444", text: "Denied" }
};

export function MyAppointments({ onNavigate }: MyAppointmentsProps) {

  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const userName = localStorage.getItem("userName") || "";

  // ⭐ FIX — Now appointments will refresh instantly
  useEffect(() => {
    if (!userName) return;

    getUserAppointments(userName)
      .then((res) => {
        setAppointments(res.data);
      })
      .catch(() => {
        alert("Cannot fetch appointments from backend");
      });

  }, [userName]);  // ⭐ IMPORTANT FIX

  return (
    <div className="flex flex-col min-h-screen bg-black">

      {/* Header */}
      <div
        className="flex items-center bg-[#0C0C0C]"
        style={{
          padding: "16px",
          height: "64px",
          borderBottom: "1px solid #7A3EF5",
          gap: "16px"
        }}
      >
        <button
          onClick={() => onNavigate("user-dashboard")}
          className="text-white hover:text-[#7A3EF5]"
        >
          <ArrowLeft size={24} />
        </button>
        <span className="text-white">My Appointments</span>
      </div>

      {/* Content */}
      <div className="flex flex-col" style={{ padding: "20px", gap: "16px" }}>

        {/* ⭐ Appointments List */}
        {appointments.length > 0 &&
          appointments.map((appointment) => (
            <div
              key={appointment._id}
              className="flex flex-col bg-[#111] rounded-[16px]"
              style={{ padding: "16px", gap: "12px" }}
            >
              {/* Service + Status */}
              <div className="flex items-center justify-between">
                <h3 className="text-white">{appointment.service}</h3>

                <span
                  className="text-white rounded-full"
                  style={{
                    backgroundColor: statusColors[appointment.status].bg,
                    padding: "4px 12px",
                    fontSize: "14px"
                  }}
                >
                  {statusColors[appointment.status].text}
                </span>
              </div>

              {/* Date + Time */}
              <div className="flex items-center text-gray-400" style={{ gap: "16px" }}>
                <div className="flex items-center" style={{ gap: "8px" }}>
                  <Calendar size={16} />
                  <span>{appointment.date}</span>
                </div>
                <div className="flex items-center" style={{ gap: "8px" }}>
                  <Clock size={16} />
                  <span>{appointment.time}</span>
                </div>
              </div>

              {/* Payment */}
              <div className="text-gray-400">
                Payment Mode:{" "}
                <span className="text-white">
                  {appointment.paymentMode || "Not Selected"}
                </span>
              </div>

              {/* Actions */}
              {appointment.status === "Approved" && (
                <button
                  className="bg-[#7A3EF5] text-white rounded-lg hover:bg-[#6A2EE5] transition-colors"
                  style={{ padding: "12px" }}
                >
                  View Details
                </button>
              )}

              {appointment.status === "Pending" && (
                <button
                  className="bg-gray-700 text-white rounded-lg hover:bg-gray-600 transition-colors"
                  style={{ padding: "12px" }}
                >
                  Cancel Request
                </button>
              )}
            </div>
          ))}

        {/* ⭐ No Appointments */}
        {appointments.length === 0 && (
          <div
            className="flex flex-col items-center justify-center"
            style={{ padding: "40px", gap: "16px" }}
          >
            <Calendar size={48} className="text-gray-600" />
            <p className="text-gray-400 text-center">No appointments yet</p>
            <button
              onClick={() => onNavigate("book-appointment")}
              className="bg-[#7A3EF5] text-white rounded-lg hover:bg-[#6A2EE5] transition-colors"
              style={{ padding: "12px 24px" }}
            >
              Book Now
            </button>
          </div>
        )}

      </div>
    </div>
  );
}
