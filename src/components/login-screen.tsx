import { useState } from 'react';
import { UserType } from '../App';
import { loginUser } from "../api";
import { Screen } from "../App";

interface LoginScreenProps {
  onLogin: (type: UserType, name: string) => void;
  onNavigate: (screen: Screen) => void;   // ⭐ Add Navigation Prop
}

export function LoginScreen({ onLogin, onNavigate }: LoginScreenProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  // 🟣 LOGIN SUBMIT
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const res = await loginUser(email, password);

      if (res.data.success) {
        const userName = res.data.user.name;
        const userRole = res.data.user.role;  // ⭐ backend role

        // store in localStorage
        localStorage.setItem("userName", userName);
        localStorage.setItem("role", userRole);

        // ⭐ navigate based on role
        onLogin(userRole as UserType, userName);

      } else {
        alert("Invalid email or password");
      }

    } catch (error) {
      alert("Backend Not Responding");
    }
  };

  return (
    <div
      className="flex items-center justify-center min-h-screen w-full"
      style={{ width: '360px', height: '800px', margin: '0 auto' }}
    >
      <div
        className="flex flex-col bg-[#111111] rounded-[20px]"
        style={{
          padding: '24px',
          gap: '16px',
          border: '1px solid #7A3EF5'
        }}
      >
        <h1 className="text-white text-center text-xl">Login</h1>

        {/* FORM */}
        <form onSubmit={handleSubmit} className="flex flex-col" style={{ gap: '12px' }}>
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="bg-black text-white rounded-lg outline-none focus:ring-1 focus:ring-purple-500"
            style={{ padding: '16px' }}
            required
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="bg-black text-white rounded-lg outline-none focus:ring-1 focus:ring-purple-500"
            style={{ padding: '16px' }}
            required
          />

          <button
            type="submit"
            className="bg-[#7A3EF5] text-white rounded-lg hover:bg-[#6A2EE5] transition-colors"
            style={{ padding: '16px' }}
          >
            Login
          </button>
        </form>

        {/* CREATE ACCOUNT BUTTON */}
        <div className="flex items-center justify-center">
          <button
            className="text-[#7A3EF5] hover:underline"
            onClick={() => onNavigate("register")}    // ⭐ OPEN REGISTER PAGE
          >
            Create Account
          </button>
        </div>
      </div>
    </div>
  );
}
