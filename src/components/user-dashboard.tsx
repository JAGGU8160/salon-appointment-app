import { Bell } from 'lucide-react';
import { Screen } from '../App';

interface UserDashboardProps {
  userName: string;
  onLogout: () => void;
  onNavigate: (screen: Screen) => void;
}

export function UserDashboard({ userName, onLogout, onNavigate }: UserDashboardProps) {
  return (
    <div className="flex flex-col min-h-screen bg-black">
      {/* Header */}
      <div 
        className="flex items-center justify-between bg-[#0C0C0C]"
        style={{
          padding: '16px',
          height: '64px',
          borderBottom: '1px solid #7A3EF5'
        }}
      >
        <span className="text-white">Welcome, {userName}</span>
        <div className="flex items-center" style={{ gap: '12px' }}>
          <button
            onClick={() => onNavigate('notifications')}
            className="text-white hover:text-[#7A3EF5] transition-colors"
          >
            <Bell size={20} />
          </button>
          <button
            onClick={onLogout}
            className="text-[#7A3EF5] hover:underline"
          >
            Logout
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div 
        className="flex flex-col flex-1"
        style={{
          padding: '20px',
          gap: '20px'
        }}
      >
        {/* Book Appointment Button */}
        <button
          onClick={() => onNavigate('book-appointment')}
          className="bg-[#7A3EF5] text-white rounded-[16px] hover:bg-[#6A2EE5] transition-colors"
          style={{ padding: '24px' }}
        >
          Book Appointment
        </button>

        {/* My Appointments Card */}
        <button
          onClick={() => onNavigate('my-appointments')}
          className="flex items-center justify-center bg-black rounded-[16px] hover:bg-[#111] transition-colors"
          style={{
            padding: '20px',
            border: '1px solid #7A3EF5'
          }}
        >
          <span className="text-white">My Appointments</span>
        </button>

        {/* My Profile Card */}
        <button
          onClick={() => onNavigate('my-profile')}
          className="flex items-center justify-center bg-black rounded-[16px] hover:bg-[#111] transition-colors"
          style={{
            padding: '20px',
            border: '1px solid #7A3EF5'
          }}
        >
          <span className="text-white">My Profile</span>
        </button>
      </div>
    </div>
  );
}
