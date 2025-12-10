import { useState } from "react";
import { Screen } from "../App";
import { registerUser } from "../api";

interface RegisterScreenProps {
  onNavigate: (screen: Screen) => void;
}

export function RegisterScreen({ onNavigate }: RegisterScreenProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // ⭐ Role fixed = customer only
  const role = "customer";

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const res = await registerUser({ name, email, password, role });

      if (res.data.success) {
        alert("Account created successfully!");
        onNavigate("login");
      } else {
        alert(res.data.message || "Registration failed");
      }
    } catch (error) {
      alert("Backend not responding");
    }
  };

  return (
    <div
      className="flex items-center justify-center min-h-screen w-full"
      style={{ width: "360px", height: "800px", margin: "0 auto" }}
    >
      <div
        className="flex flex-col bg-[#111111] rounded-[20px]"
        style={{
          padding: "24px",
          gap: "16px",
          border: "1px solid #7A3EF5",
        }}
      >
        <h1 className="text-white text-center text-xl">Create Account</h1>

        {/* Register Form */}
        <form onSubmit={handleRegister} className="flex flex-col" style={{ gap: "12px" }}>
          <input
            type="text"
            placeholder="Full Name"
            className="bg-black text-white rounded-lg outline-none focus:ring-1 focus:ring-purple-500"
            style={{ padding: "16px" }}
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />

          <input
            type="email"
            placeholder="Email Address"
            className="bg-black text-white rounded-lg outline-none focus:ring-1 focus:ring-purple-500"
            style={{ padding: "16px" }}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Create Password"
            className="bg-black text-white rounded-lg outline-none focus:ring-1 focus:ring-purple-500"
            style={{ padding: "16px" }}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button
            type="submit"
            className="bg-[#7A3EF5] text-white rounded-lg hover:bg-[#6A2EE5] transition-colors"
            style={{ padding: "16px" }}
          >
            Register
          </button>
        </form>

        <button
          onClick={() => onNavigate("login")}
          className="text-[#7A3EF5] hover:underline text-center"
        >
          Already have an account? Login
        </button>
      </div>
    </div>
  );
}
