// src/components/book-appointment.tsx
import { useState } from "react";
import { ArrowLeft, Scissors, Sparkles, Waves, Check } from "lucide-react";
import { bookAppointment, createOrder } from "../api";
import type { Screen } from "../App";

// Let TypeScript know Razorpay exists on window
declare global {
  interface Window {
    Razorpay: any;
  }
}

// For dev we hardcode test key (easiest for you right now)
// You can later move this to Vite env if you want.
const RAZORPAY_KEY_ID = "rzp_test_RB4YBY1PoFLtEK";

// ---- PRICE HELPER ----
const getServiceAmount = (serviceId: number | null): number => {
  switch (serviceId) {
    case 1:
      return 200; // Hair Cut
    case 2:
      return 150; // Shaving
    case 3:
      return 300; // Face Massage
    case 4:
      return 250; // Hair Wash
    default:
      return 0;
  }
};

interface BookAppointmentProps {
  onNavigate: (screen: Screen) => void;
}

export function BookAppointment({ onNavigate }: BookAppointmentProps) {
  const [step, setStep] = useState(1);
  const [selectedService, setSelectedService] = useState<number | null>(null);
  const [selectedDate, setSelectedDate] = useState<number | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [selectedPayment, setSelectedPayment] = useState<number | null>(null);

  const services = [
    { id: 1, name: "Hair Cut", price: "₹200", icon: Scissors },
    { id: 2, name: "Shaving", price: "₹150", icon: Sparkles },
    { id: 3, name: "Face Massage", price: "₹300", icon: Waves },
    { id: 4, name: "Hair Wash", price: "₹250", icon: Waves },
  ];

  const dates = Array.from({ length: 7 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() + i);
    const dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

    return {
      id: i + 1,
      day: dayNames[d.getDay()],
      date: d.getDate().toString().padStart(2, "0"),
      fullDate: `${d.getFullYear()}-${(d.getMonth() + 1)
        .toString()
        .padStart(2, "0")}-${d.getDate().toString().padStart(2, "0")}`,
    };
  });

  const timeSlots = [
    "10:00 AM",
    "11:00 AM",
    "12:00 PM",
    "01:00 PM",
    "02:00 PM",
    "03:00 PM",
    "04:00 PM",
    "05:00 PM",
    "06:00 PM",
  ];

  const paymentMethods = [
    { id: 1, name: "Cash", description: "Pay at shop" },
    { id: 2, name: "UPI / PhonePe", description: "Secure UPI Payment" },
    { id: 3, name: "Google Pay", description: "Instant UPI Payment" },
  ];

  const handleBack = () => {
    if (step > 1) setStep(step - 1);
    else onNavigate("user-dashboard");
  };

  // ---------- NEXT / CONFIRM ----------
  const handleNext = async () => {
    // step switching
    if (step === 1 && selectedService) {
      setStep(2);
      return;
    }

    if (step === 2 && selectedDate && selectedTime) {
      setStep(3);
      return;
    }

    // FINAL STEP: payment + booking
    if (
      step === 3 &&
      selectedPayment &&
      selectedService &&
      selectedDate &&
      selectedTime
    ) {
      const userName = localStorage.getItem("userName") || "Unknown User";
      const selectedServiceObj = services.find((s) => s.id === selectedService)!;
      const selectedDateObj = dates.find((d) => d.id === selectedDate)!;
      const paymentMethodName =
        paymentMethods.find((p) => p.id === selectedPayment)?.name || "Cash";

      const basePayload = {
        userName,
        userPhone: "9999999999",
        service: selectedServiceObj.name,
        date: selectedDateObj.fullDate,
        time: selectedTime,
        paymentMode: paymentMethodName,
      };

      // ✅ CASH: no Razorpay
      if (paymentMethodName === "Cash") {
        try {
          await bookAppointment(basePayload);
          alert("Appointment booked successfully (Cash)!");
          onNavigate("my-appointments");
        } catch (err) {
          console.error(err);
          alert("Backend error. Try again.");
        }
        return;
      }

      // ✅ ONLINE: create Razorpay order then open checkout
      try {
        const amount = getServiceAmount(selectedService);
        const orderRes = await createOrder(amount);
        const { order } = orderRes.data;

        const options = {
          key: RAZORPAY_KEY_ID,
          amount: order.amount,
          currency: order.currency,
          name: "Salon Appointment",
          description: selectedServiceObj.name,
          order_id: order.id,
          handler: async (response: any) => {
            try {
              await bookAppointment({
                ...basePayload,
                paymentMode: paymentMethodName + " (Razorpay)",
                paymentId: response.razorpay_payment_id,
                orderId: response.razorpay_order_id,
              });

              alert("Payment successful & appointment booked!");
              onNavigate("my-appointments");
            } catch (err) {
              console.error(err);
              alert(
                "Payment captured but appointment was not saved. Please contact the shop."
              );
            }
          },
          prefill: {
            name: userName,
            email: "test@example.com",
            contact: "9999999999",
          },
          theme: {
            color: "#7A3EF5",
          },
        };

        const rzp = new window.Razorpay(options);
        rzp.open();
      } catch (err) {
        console.error(err);
        alert("Unable to start payment. Try again.");
      }
    }
  };

  // ---------- UI ----------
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
          onClick={handleBack}
          className="text-white hover:text-[#7A3EF5]"
        >
          <ArrowLeft size={24} />
        </button>
        <span className="text-white">Book Appointment - Step {step}/3</span>
      </div>

      {/* Main */}
      <div
        className="flex flex-col flex-1"
        style={{ padding: "20px", gap: "24px" }}
      >
        {/* Step 1 — Service */}
        {step === 1 && (
          <>
            <h2 className="text-white">Select Service</h2>
            <div
              className="flex flex-wrap"
              style={{ gap: "16px", padding: "8px" }}
            >
              {services.map((service) => {
                const Icon = service.icon;
                return (
                  <button
                    key={service.id}
                    onClick={() => setSelectedService(service.id)}
                    className="flex flex-col items-center bg-[#111] rounded-[16px]"
                    style={{
                      padding: "16px",
                      border:
                        selectedService === service.id
                          ? "2px solid #7A3EF5"
                          : "2px solid transparent",
                      flex: "1 1 calc(50% - 8px)",
                      minWidth: "140px",
                    }}
                  >
                    <Icon size={32} className="text-[#7A3EF5]" />
                    <span className="text-white mt-2">{service.name}</span>
                    <span className="text-gray-400">{service.price}</span>
                  </button>
                );
              })}
            </div>
          </>
        )}

        {/* Step 2 — Date & Time */}
        {step === 2 && (
          <>
            <h2 className="text-white">Select Date & Time</h2>

            <div>
              <h3 className="text-white mb-3">Choose Date</h3>
              <div
                className="flex overflow-x-auto"
                style={{ gap: "12px" }}
              >
                {dates.map((date) => (
                  <button
                    key={date.id}
                    onClick={() => setSelectedDate(date.id)}
                    className="flex flex-col items-center bg-[#111] rounded-[12px]"
                    style={{
                      padding: "12px 20px",
                      border:
                        selectedDate === date.id
                          ? "2px solid #7A3EF5"
                          : "2px solid transparent",
                      minWidth: "70px",
                    }}
                  >
                    <span className="text-gray-400">{date.day}</span>
                    <span className="text-white">{date.date}</span>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-white mb-3">Choose Time</h3>
              <div className="flex flex-wrap" style={{ gap: "12px" }}>
                {timeSlots.map((time) => (
                  <button
                    key={time}
                    onClick={() => setSelectedTime(time)}
                    className="bg-[#111] text-white rounded-[24px]"
                    style={{
                      padding: "12px 20px",
                      border:
                        selectedTime === time
                          ? "2px solid #7A3EF5"
                          : "2px solid transparent",
                    }}
                  >
                    {time}
                  </button>
                ))}
              </div>
            </div>
          </>
        )}

        {/* Step 3 — Payment */}
        {step === 3 && (
          <>
            <h2 className="text-white">Payment Method</h2>
            <div className="flex flex-col" style={{ gap: "16px" }}>
              {paymentMethods.map((method) => (
                <button
                  key={method.id}
                  onClick={() => setSelectedPayment(method.id)}
                  className="flex items-center bg-[#111] rounded-[16px]"
                  style={{
                    padding: "16px",
                    gap: "16px",
                    border:
                      selectedPayment === method.id
                        ? "2px solid #7A3EF5"
                        : "2px solid transparent",
                  }}
                >
                  <div className="w-12 h-12 bg-[#7A3EF5] rounded-full flex items-center justify-center text-white">
                    {method.name.charAt(0)}
                  </div>
                  <div className="flex flex-col flex-1">
                    <span className="text-white">{method.name}</span>
                    <span className="text-gray-400">
                      {method.description}
                    </span>
                  </div>
                  {selectedPayment === method.id && (
                    <Check size={24} className="text-[#7A3EF5]" />
                  )}
                </button>
              ))}
            </div>
          </>
        )}

        {/* Next / Confirm Button */}
        <button
          onClick={handleNext}
          disabled={
            (step === 1 && !selectedService) ||
            (step === 2 && (!selectedDate || !selectedTime)) ||
            (step === 3 && !selectedPayment)
          }
          className="bg-[#7A3EF5] text-white rounded-[16px] hover:bg-[#6A2EE5]"
          style={{ padding: "16px" }}
        >
          {step === 3 ? "Confirm Booking" : "Next"}
        </button>
      </div>
    </div>
  );
}
