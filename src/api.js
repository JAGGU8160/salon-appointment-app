// src/api.js
import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000",
});

// ---------- AUTH ----------
export const loginUser = (email, password) =>
  API.post("/login", { email, password });

// if your backend has /register
export const registerUser = (data) =>
  API.post("/register", data);

// ---------- APPOINTMENTS ----------
export const bookAppointment = (data) =>
  API.post("/appointment", data);

export const getUserAppointments = (userName) =>
  API.get(`/myappointments/${userName}`);

// barber side
export const getBarberRequests = () =>
  API.get("/barber/requests");

export const approveAppointment = (id) =>
  API.post("/barber/approve", { id });

export const denyAppointment = (id) =>
  API.post("/barber/deny", { id });

// ---------- DASHBOARD STATS (for App.tsx) ----------
export const getTotalAppointments = () =>
  API.get("/dashboard/total-appointments");

export const getTotalClients = () =>
  API.get("/dashboard/total-clients");

// ---------- PAYMENTS ----------
export const createOrder = (amount) =>
  API.post("/create-order", { amount });

export default API;
