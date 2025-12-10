import { Bell, Calendar, Clock, DollarSign, Users } from 'lucide-react';
import { Screen } from '../App';

interface BarberDashboardProps {
  userName: string;
  onLogout: () => void;
  onNavigate: (screen: Screen) => void;
  pendingRequests: number;
  totalAppointments: number;
  totalClients: number;
}

export function BarberDashboard({ 
  userName, 
  onLogout, 
  onNavigate, 
  pendingRequests,
  totalAppointments,
  totalClients
}: BarberDashboardProps) {

  const stats = [
    { id: 1, label: 'Total Appointments', value: String(totalAppointments ?? 0), icon: Calendar },
    { id: 2, label: 'Pending Requests', value: String(pendingRequests ?? 0), icon: Clock },
    { id: 3, label: 'Total Clients', value: String(totalClients ?? 0), icon: Users },
    { id: 4, label: 'Revenue Today', value: '$320', icon: DollarSign },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-black">
      
      <div 
        className="flex items-center justify-between bg-[#0C0C0C]"
        style={{ padding: '16px', height: '64px', borderBottom: '1px solid #7A3EF5' }}
      >
        <span className="text-white">Barber Dashboard</span>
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

      <div className="flex flex-col" style={{ padding: '20px', gap: '20px' }}>
        
        <div>
          <h1 className="text-white">Welcome back, {userName}!</h1>
          <p className="text-gray-400">Here's your business overview</p>
        </div>

        <div className="flex flex-wrap" style={{ gap: '16px' }}>
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.id}
                className="flex items-center bg-[#7A3EF5] rounded-[16px]"
                style={{ padding: '16px', gap: '12px', flex: '1 1 calc(50% - 8px)', minWidth: '140px' }}
              >
                <Icon size={32} className="text-white" />
                <div className="flex flex-col">
                  <span className="text-white opacity-80">{stat.label}</span>
                  <span className="text-white">{stat.value}</span>
                </div>
              </div>
            );
          })}
        </div>

        <div className="flex flex-col" style={{ gap: '16px' }}>
          <button
            onClick={() => onNavigate('appointment-requests')}
            className="bg-[#7A3EF5] text-white rounded-[16px] hover:bg-[#6A2EE5] transition-colors"
            style={{ padding: '20px' }}
          >
            View Appointment Requests
          </button>

          <button className="bg-black text-white rounded-[16px]" style={{ padding: '20px', border: '1px solid #7A3EF5' }}>
            My Schedule
          </button>

          <button className="bg-black text-white rounded-[16px]" style={{ padding: '20px', border: '1px solid #7A3EF5' }}>
            Client Management
          </button>

          <button className="bg-black text-white rounded-[16px]" style={{ padding: '20px', border: '1px solid #7A3EF5' }}>
            Revenue Reports
          </button>
        </div>
      </div>
    </div>
  );
}
