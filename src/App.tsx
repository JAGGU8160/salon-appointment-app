import { useState, useEffect } from 'react';
import { LoginScreen } from './components/login-screen';
import { RegisterScreen } from './components/register-screen';   // ⭐ NEW
import { UserDashboard } from './components/user-dashboard';
import { BookAppointment } from './components/book-appointment';
import { MyAppointments } from './components/my-appointments';
import { MyProfile } from './components/my-profile';
import { BarberDashboard } from './components/barber-dashboard';
import { AppointmentRequests } from './components/appointment-requests';
import { Notifications } from './components/notifications';

import {
  getBarberRequests,
  getTotalAppointments,
  getTotalClients
} from "./api";

export type UserType = 'customer' | 'barber' | null;

export type Screen =
  | 'login'
  | 'register'           // ⭐ NEW
  | 'user-dashboard'
  | 'book-appointment'
  | 'my-appointments'
  | 'my-profile'
  | 'barber-dashboard'
  | 'appointment-requests'
  | 'notifications';

export interface Request {
  _id: string;
  userName: string;
  userPhone: string;
  service: string;
  date: string;
  time: string;
  status: "Pending" | "Approved" | "Denied";
}

function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('login');
  const [userType, setUserType] = useState<UserType>(null);
  const [userName, setUserName] = useState('');

  const [appointmentRequests, setAppointmentRequests] = useState<Request[]>([]);

  // Dashboard Stats
  const [totalAppointments, setTotalAppointments] = useState(0);
  const [totalClients, setTotalClients] = useState(0);

  // ⭐ Initial Fetch
  useEffect(() => {
    getBarberRequests()
      .then((res) => setAppointmentRequests(res.data))
      .catch(() => console.log("Failed to fetch appointment requests"));
  }, []);

  // ⭐ Re-fetch when dashboard opens
  useEffect(() => {
    if (currentScreen === "barber-dashboard") {

      getBarberRequests()
        .then((res) => setAppointmentRequests(res.data));

      getTotalAppointments()
        .then((res) => setTotalAppointments(res.data.total));

      getTotalClients()
        .then((res) => setTotalClients(res.data.clients));
    }
  }, [currentScreen]);

  // ⭐ Count Pending Requests
  const pendingRequestsCount = appointmentRequests.filter(
    (req) => req.status.toLowerCase() === "pending"
  ).length;

  // ⭐ Login Handler
  const handleLogin = (type: UserType, name: string) => {
    setUserType(type);
    setUserName(name);

    if (type === 'customer') setCurrentScreen('user-dashboard');
    else if (type === 'barber') setCurrentScreen('barber-dashboard');
  };

  // ⭐ Logout
  const handleLogout = () => {
    setUserType(null);
    setUserName('');
    setCurrentScreen('login');
  };

  // ⭐ Navigation System
  const navigate = (screen: Screen) => {
    setCurrentScreen(screen);
  };

  return (
    <div className="min-h-screen bg-black">

      {/* LOGIN SCREEN */}
      {currentScreen === 'login' && (
        <LoginScreen 
          onLogin={handleLogin} 
          onNavigate={navigate}    // ⭐ IMPORTANT
        />
      )}

      {/* REGISTER SCREEN */}
      {currentScreen === 'register' && (
        <RegisterScreen 
          onNavigate={navigate} 
        />
      )}

      {/* USER DASHBOARD */}
      {currentScreen === 'user-dashboard' && (
        <UserDashboard
          userName={userName}
          onLogout={handleLogout}
          onNavigate={navigate}
        />
      )}

      {/* BOOK APPOINTMENT */}
      {currentScreen === 'book-appointment' && (
        <BookAppointment onNavigate={navigate} />
      )}

      {/* MY APPOINTMENTS */}
      {currentScreen === 'my-appointments' && (
        <MyAppointments onNavigate={navigate} />
      )}

      {/* MY PROFILE */}
      {currentScreen === 'my-profile' && (
        <MyProfile onNavigate={navigate} userName={userName} />
      )}

      {/* BARBER DASHBOARD */}
      {currentScreen === 'barber-dashboard' && (
        <BarberDashboard
          userName={userName}
          onLogout={handleLogout}
          onNavigate={navigate}
          pendingRequests={pendingRequestsCount}
          totalAppointments={totalAppointments}
          totalClients={totalClients}
        />
      )}

      {/* APPOINTMENT REQUESTS */}
      {currentScreen === 'appointment-requests' && (
        <AppointmentRequests
          onNavigate={navigate}
          appointmentRequests={appointmentRequests}
          setAppointmentRequests={setAppointmentRequests}
        />
      )}

      {/* NOTIFICATIONS */}
      {currentScreen === 'notifications' && (
        <Notifications onNavigate={navigate} />
      )}

    </div>
  );
}

export default App;
