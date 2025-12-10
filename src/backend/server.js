const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const Razorpay = require("razorpay");

require("dotenv").config();


const app = express();

// -------------------- RAZORPAY INSTANCE --------------------
const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET,
});

/* -------------------- STEP 1: CORS -------------------- */
app.use(
  cors({
    origin: [/^http:\/\/localhost:\d+$/],
    methods: ["GET", "POST"],
    allowedHeaders: ["Content-Type"],
  })
);

/* -------------------- STEP 2: OPTIONS FIX -------------------- */
app.use((req, res, next) => {
  if (req.method === "OPTIONS") {
    return res.sendStatus(204);
  }
  next();
});

/* -------------------- STEP 3: JSON PARSER -------------------- */
app.use(express.json());

/* -------------------- STEP 4: MONGODB CONNECTION -------------------- */
mongoose
  .connect("mongodb://127.0.0.1:27017/barberapp")
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log(err));

/* -------------------- STEP 5: SCHEMAS -------------------- */

// USER SCHEMA
const UserSchema = new mongoose.Schema({
  name: String,
  email: String,
  password: String,
  role: { type: String, default: "customer" },   // ⭐ ROLE SUPPORT
});
const User = mongoose.model("users", UserSchema);

// APPOINTMENT SCHEMA
const AppointmentSchema = new mongoose.Schema({
  userName: String,
  userPhone: String,
  service: String,
  date: String,
  time: String,
  paymentMode: String,
  status: { type: String, default: "Pending" },
});
const Appointment = mongoose.model("appointments", AppointmentSchema);

/* -------------------- ROUTES -------------------- */

app.get("/", (req, res) => {
  res.send("Backend running successfully!");                
});



// -------------------- REGISTER --------------------
app.post("/register", async (req, res) => {
  try {
    const { name, email, password, role } = req.body;

    const exists = await User.findOne({ email });
    if (exists) {
      return res.json({ success: false, message: "User already exists" });
    }

    const user = new User({ name, email, password });
    await user.save();

    res.json({ success: true, user });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Registration failed" });
  }
});


/* -------------------- LOGIN -------------------- */
app.post("/login", async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email, password });

  if (!user) {
    return res.json({ success: false, message: "Invalid Credentials" });
  }

  res.json({
    success: true,
    message: "Login Successful",
    user: {
      name: user.name,
      role: user.role,
    },
  });
});

// -------------------- CREATE RAZORPAY ORDER --------------------
app.post("/create-order", async (req, res) => {
  try {
    const { amount } = req.body; // amount in INR

    const options = {
      amount: amount * 100, // Razorpay takes paise
      currency: "INR",
      receipt: "order_rcptid_" + Date.now(),
    };

    const order = await razorpay.orders.create(options);
    res.json({ success: true, order });

  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Order creation failed" });
  }
});


/* -------------------- BOOK APPOINTMENT -------------------- */
app.post("/appointment", async (req, res) => {
  try {
    const appointment = new Appointment(req.body);
    await appointment.save();
    res.json({ success: true, message: "Appointment Booked Successfully" });
  } catch (err) {
    res.status(500).json({ success: false, message: "Error saving appointment" });
  }
});

/* -------------------- GET USER APPOINTMENTS -------------------- */
app.get("/myappointments/:userName", async (req, res) => {
  const data = await Appointment.find({ userName: req.params.userName });
  res.json(data);
});

/* -------------------- BARBER: GET ALL REQUESTS -------------------- */
app.get("/barber/requests", async (req, res) => {
  const requests = await Appointment.find();
  res.json(requests);
});

/* -------------------- APPROVE APPOINTMENT -------------------- */
app.post("/barber/approve", async (req, res) => {
  const { id } = req.body;

  const updated = await Appointment.findByIdAndUpdate(
    id,
    { status: "Approved" },
    { new: true }
  );

  res.json({ success: true, updated });
});

/* -------------------- DENY APPOINTMENT -------------------- */
app.post("/barber/deny", async (req, res) => {
  const { id } = req.body;

  const updated = await Appointment.findByIdAndUpdate(
    id,
    { status: "Denied" },
    { new: true }
  );

  res.json({ success: true, updated });
});

/* -------------------- TOTAL APPOINTMENTS -------------------- */
app.get("/barber/total-appointments", async (req, res) => {
  const total = await Appointment.countDocuments();
  res.json({ total });
});

/* -------------------- TOTAL UNIQUE CLIENTS (USERS collection) -------------------- */
app.get("/barber/total-clients", async (req, res) => {
  try {
    const count = await User.countDocuments({ role: "customer" });
    res.json({ clients: count });
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
});

/* -------------------- START SERVER -------------------- */
app.listen(5000, () => console.log("Server running on port 5000"));
