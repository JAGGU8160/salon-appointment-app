import { ArrowLeft, CheckCircle, XCircle, Clock, Bell } from 'lucide-react';
import { Screen } from '../App';

interface NotificationsProps {
  onNavigate: (screen: Screen) => void;
}

interface Notification {
  id: number;
  type: 'success' | 'error' | 'info' | 'warning';
  title: string;
  message: string;
  time: string;
}

const notifications: Notification[] = [
  {
    id: 1,
    type: 'success',
    title: 'Appointment Confirmed',
    message: 'Your haircut appointment on Dec 10 at 10:00 AM has been approved.',
    time: '2 hours ago'
  },
  {
    id: 2,
    type: 'info',
    title: 'Reminder',
    message: 'You have an appointment tomorrow at 2:00 PM.',
    time: '5 hours ago'
  },
  {
    id: 3,
    type: 'error',
    title: 'Appointment Cancelled',
    message: 'Your appointment request for Dec 9 has been denied.',
    time: '1 day ago'
  },
  {
    id: 4,
    type: 'warning',
    title: 'Payment Pending',
    message: 'Please complete payment for your upcoming appointment.',
    time: '2 days ago'
  },
];

const iconMap = {
  success: CheckCircle,
  error: XCircle,
  info: Bell,
  warning: Clock
};

const colorMap = {
  success: '#10B981',
  error: '#EF4444',
  info: '#7A3EF5',
  warning: '#F59E0B'
};

export function Notifications({ onNavigate }: NotificationsProps) {
  return (
    <div className="flex flex-col min-h-screen bg-black">
      {/* Header */}
      <div 
        className="flex items-center bg-[#0C0C0C]"
        style={{
          padding: '16px',
          height: '64px',
          borderBottom: '1px solid #7A3EF5',
          gap: '16px'
        }}
      >
        <button 
          onClick={() => onNavigate('user-dashboard')} 
          className="text-white hover:text-[#7A3EF5]"
        >
          <ArrowLeft size={24} />
        </button>
        <span className="text-white">Notifications</span>
      </div>

      {/* Main Content */}
      <div 
        className="flex flex-col"
        style={{
          padding: '16px',
          gap: '12px'
        }}
      >
        {notifications.map((notification) => {
          const Icon = iconMap[notification.type];
          return (
            <div
              key={notification.id}
              className="flex bg-[#111] rounded-[12px] hover:bg-[#1a1a1a] transition-colors cursor-pointer"
              style={{
                padding: '12px',
                gap: '12px'
              }}
            >
              {/* Icon */}
              <div 
                className="flex items-center justify-center rounded-full flex-shrink-0"
                style={{
                  width: '40px',
                  height: '40px',
                  backgroundColor: colorMap[notification.type] + '20'
                }}
              >
                <Icon 
                  size={20} 
                  style={{ color: colorMap[notification.type] }}
                />
              </div>

              {/* Content */}
              <div className="flex flex-col flex-1" style={{ gap: '4px' }}>
                <div className="flex items-center justify-between">
                  <span className="text-white">{notification.title}</span>
                  <span className="text-gray-500">{notification.time}</span>
                </div>
                <p className="text-gray-400">{notification.message}</p>
              </div>
            </div>
          );
        })}

        {notifications.length === 0 && (
          <div className="flex flex-col items-center justify-center" style={{ padding: '40px', gap: '16px' }}>
            <Bell size={48} className="text-gray-600" />
            <p className="text-gray-400 text-center">No notifications</p>
          </div>
        )}
      </div>
    </div>
  );
}
