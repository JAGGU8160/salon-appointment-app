import { useEffect } from 'react';
import { ArrowLeft, Calendar, Clock, User, CheckCircle, XCircle } from 'lucide-react';
import { Screen, Request } from '../App';
import { getBarberRequests, approveAppointment, denyAppointment } from "../api";

interface AppointmentRequestsProps {
  onNavigate: (screen: Screen) => void;
  appointmentRequests: Request[];
  setAppointmentRequests: React.Dispatch<React.SetStateAction<Request[]>>;
}

export function AppointmentRequests({
  onNavigate,
  appointmentRequests,
  setAppointmentRequests
}: AppointmentRequestsProps) {

  // ⭐ FETCH LATEST DATA ON PAGE LOAD
  const refreshList = () => {
    getBarberRequests()
      .then((res) => setAppointmentRequests(res.data))
      .catch(() => alert("Cannot fetch appointment requests from server"));
  };

  useEffect(() => {
    refreshList();  // load fresh data once
  }, []);

  // ⭐ APPROVE APPOINTMENT
  const handleApprove = async (id: string) => {
    await approveAppointment(id);
    refreshList();  // fetch new list again from backend
  };

  // ⭐ DENY APPOINTMENT
  const handleDeny = async (id: string) => {
    await denyAppointment(id);
    refreshList();  // fetch new list again from backend
  };

  return (
    <div className="flex flex-col min-h-screen bg-black">

      {/* Header */}
      <div
        className="flex items-center bg-[#0C0C0C]"
        style={{
          padding: "16px",
          height: "64px",
          borderBottom: "1px solid #7A3EF5",
          gap: "16px",
        }}
      >
        <button
          onClick={() => onNavigate("barber-dashboard")}
          className="text-white hover:text-[#7A3EF5]"
        >
          <ArrowLeft size={24} />
        </button>
        <span className="text-white">Appointment Requests</span>
      </div>

      {/* Main */}
      <div className="flex flex-col" style={{ padding: "20px", gap: "20px" }}>

        {appointmentRequests.map((request) => (
          <div
            key={request._id}
            className="flex flex-col bg-[#111] rounded-[16px]"
            style={{ padding: "16px", gap: "12px" }}
          >
            
            {/* User Info */}
            <div className="flex items-center" style={{ gap: "12px" }}>
              <div className="w-12 h-12 bg-[#7A3EF5] rounded-full flex items-center justify-center">
                <User size={24} className="text-white" />
              </div>
              <div className="flex flex-col">
                <span className="text-white">{request.userName}</span>
                <span className="text-gray-400">{request.service}</span>
                <span className="text-gray-400">{request.userPhone}</span>
              </div>
            </div>

            {/* Date & Time */}
            <div className="flex items-center text-gray-400" style={{ gap: "16px" }}>
              <div className="flex items-center" style={{ gap: "8px" }}>
                <Calendar size={16} />
                <span>{request.date}</span>
              </div>

              <div className="flex items-center" style={{ gap: "8px" }}>
                <Clock size={16} />
                <span>{request.time}</span>
              </div>
            </div>

            {/* Pending Buttons */}
            {request.status === "Pending" && (
              <div className="flex" style={{ gap: "16px" }}>
                <button
                  onClick={() => handleApprove(request._id)}
                  className="flex-1 bg-[#7A3EF5] text-white rounded-lg hover:bg-[#6A2EE5] transition-colors flex items-center justify-center"
                  style={{ padding: "12px", gap: "8px" }}
                >
                  <CheckCircle size={20} />
                  Approve
                </button>

                <button
                  onClick={() => handleDeny(request._id)}
                  className="flex-1 bg-[#EF4444] text-white rounded-lg hover:bg-[#DC2626] transition-colors flex items-center justify-center"
                  style={{ padding: "12px", gap: "8px" }}
                >
                  <XCircle size={20} />
                  Deny
                </button>
              </div>
            )}

            {/* Approved */}
            {request.status === "Approved" && (
              <div
                className="bg-[#10B981] text-white rounded-lg text-center"
                style={{ padding: "12px" }}
              >
                Approved
              </div>
            )}

            {/* Denied */}
            {request.status === "Denied" && (
              <div
                className="bg-[#EF4444] text-white rounded-lg text-center"
                style={{ padding: "12px" }}
              >
                Denied
              </div>
            )}

          </div>
        ))}

        {/* No Requests */}
        {appointmentRequests.length === 0 && (
          <div
            className="flex flex-col items-center justify-center"
            style={{ padding: "40px", gap: "16px" }}
          >
            <Calendar size={48} className="text-gray-600" />
            <p className="text-gray-400 text-center">
              No appointment requests
            </p>
          </div>
        )}

      </div>

    </div>
  );
}
