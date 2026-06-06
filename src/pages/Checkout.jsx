import { useState } from "react";
import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";

const Checkout = () => {
  const { cartItems, cartTotal, clearCart } = useCart();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
  });

  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  // Handle input change
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "" });
  };

  // Validate form
  const validate = () => {
    const newErrors = {};
    if (!form.fullName.trim()) newErrors.fullName = "Full name is required";
    if (!form.email.trim()) newErrors.email = "Email is required";
    if (!form.phone.trim()) newErrors.phone = "Phone number is required";
    if (!form.address.trim()) newErrors.address = "Address is required";
    if (!form.city.trim()) newErrors.city = "City is required";
    if (!form.state.trim()) newErrors.state = "State is required";
    return newErrors;
  };

  // Handle Paystack payment
  const handlePayment = () => {
    const newErrors = validate();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    const handler = window.PaystackPop.setup({
      key: "pk_test_7b01ec182ed124252cb15879ec0a1d8009fc9942", 
      email: form.email,
      amount: cartTotal * 100, // Paystack uses kobo
      currency: "NGN",
      ref: `agro_${Date.now()}`,
      callback: (response) => {
        console.log("Payment successful:", response.reference);
        setSubmitted(true);
        clearCart();
      },
      onClose: () => {
        alert("Payment cancelled. Your cart is still saved.");
      },
    });

    handler.openIframe();
  };

  // Success screen
  if (submitted) {
    return (
      <div className="min-h-screen bg-[#F7F4EE] flex flex-col items-center justify-center text-center px-6">
        <p className="text-6xl mb-4">✅</p>
        <h2 className="text-3xl font-bold text-[#2D6A4F] mb-2">
          Order Placed!
        </h2>
        <p className="text-gray-500 mb-6">
          Thank you {form.fullName}, your order has been received.
        </p>
        <button
          onClick={() => navigate("/")}
          className="bg-[#2D6A4F] text-white px-8 py-3 rounded-full font-semibold hover:bg-[#E9A61A] hover:text-[#1C1A14] transition-colors duration-300"
        >
          Back to Home
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F7F4EE]">
      {/* Page Header */}
      <div className="bg-[#2D6A4F] py-14 px-6 text-center">
        <p className="text-[#E9A61A] text-sm uppercase tracking-widest mb-2">
          Final Step
        </p>
        <h1 className="text-4xl font-bold text-white">Checkout</h1>
      </div>

      <div className="max-w-5xl mx-auto px-6 py-10">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Delivery Form */}
          <div className="flex-1 bg-white rounded-2xl shadow-sm p-6">
            <h2 className="text-lg font-bold text-[#1C1A14] mb-6">
              Delivery Information
            </h2>

            <div className="flex flex-col gap-4">
              {/* Full Name */}
              <div>
                <label className="text-sm font-semibold text-[#1C1A14] block mb-1">
                  Full Name
                </label>
                <input
                  type="text"
                  name="fullName"
                  value={form.fullName}
                  onChange={handleChange}
                  placeholder="e.g. Emeka Okafor"
                  className={`w-full px-4 py-2 rounded-xl border focus:outline-none focus:ring-2 focus:ring-[#2D6A4F] ${
                    errors.fullName ? "border-red-400" : "border-gray-300"
                  }`}
                />
                {errors.fullName && (
                  <p className="text-red-400 text-xs mt-1">{errors.fullName}</p>
                )}
              </div>

              {/* Email */}
              <div>
                <label className="text-sm font-semibold text-[#1C1A14] block mb-1">
                  Email Address
                </label>
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="e.g. emeka@email.com"
                  className={`w-full px-4 py-2 rounded-xl border focus:outline-none focus:ring-2 focus:ring-[#2D6A4F] ${
                    errors.email ? "border-red-400" : "border-gray-300"
                  }`}
                />
                {errors.email && (
                  <p className="text-red-400 text-xs mt-1">{errors.email}</p>
                )}
              </div>

              {/* Phone */}
              <div>
                <label className="text-sm font-semibold text-[#1C1A14] block mb-1">
                  Phone Number
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="e.g. 08012345678"
                  className={`w-full px-4 py-2 rounded-xl border focus:outline-none focus:ring-2 focus:ring-[#2D6A4F] ${
                    errors.phone ? "border-red-400" : "border-gray-300"
                  }`}
                />
                {errors.phone && (
                  <p className="text-red-400 text-xs mt-1">{errors.phone}</p>
                )}
              </div>

              {/* Address */}
              <div>
                <label className="text-sm font-semibold text-[#1C1A14] block mb-1">
                  Delivery Address
                </label>
                <textarea
                  name="address"
                  value={form.address}
                  onChange={handleChange}
                  placeholder="e.g. 12 Farm Road, Bodija"
                  rows={3}
                  className={`w-full px-4 py-2 rounded-xl border focus:outline-none focus:ring-2 focus:ring-[#2D6A4F] resize-none ${
                    errors.address ? "border-red-400" : "border-gray-300"
                  }`}
                />
                {errors.address && (
                  <p className="text-red-400 text-xs mt-1">{errors.address}</p>
                )}
              </div>

              {/* City + State */}
              <div className="flex gap-4">
                <div className="flex-1">
                  <label className="text-sm font-semibold text-[#1C1A14] block mb-1">
                    City
                  </label>
                  <input
                    type="text"
                    name="city"
                    value={form.city}
                    onChange={handleChange}
                    placeholder="e.g. Ibadan"
                    className={`w-full px-4 py-2 rounded-xl border focus:outline-none focus:ring-2 focus:ring-[#2D6A4F] ${
                      errors.city ? "border-red-400" : "border-gray-300"
                    }`}
                  />
                  {errors.city && (
                    <p className="text-red-400 text-xs mt-1">{errors.city}</p>
                  )}
                </div>
                <div className="flex-1">
                  <label className="text-sm font-semibold text-[#1C1A14] block mb-1">
                    State
                  </label>
                  <input
                    type="text"
                    name="state"
                    value={form.state}
                    onChange={handleChange}
                    placeholder="e.g. Oyo"
                    className={`w-full px-4 py-2 rounded-xl border focus:outline-none focus:ring-2 focus:ring-[#2D6A4F] ${
                      errors.state ? "border-red-400" : "border-gray-300"
                    }`}
                  />
                  {errors.state && (
                    <p className="text-red-400 text-xs mt-1">{errors.state}</p>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:w-80">
            <div className="bg-white rounded-2xl shadow-sm p-6 sticky top-24">
              <h2 className="text-lg font-bold text-[#1C1A14] mb-4">
                Order Summary
              </h2>

              {cartItems.map((item) => (
                <div
                  key={item.id}
                  className="flex justify-between text-sm text-gray-500 mb-2"
                >
                  <span>
                    {item.name} × {item.quantity}
                  </span>
                  <span>₦{(item.price * item.quantity).toLocaleString()}</span>
                </div>
              ))}

              <div className="border-t border-gray-100 mt-4 pt-4 mb-6">
                <div className="flex justify-between font-bold text-[#1C1A14] text-lg">
                  <span>Total</span>
                  <span>₦{cartTotal.toLocaleString()}</span>
                </div>
              </div>

              {/* Pay Button */}
              <button
                onClick={handlePayment}
                className="w-full bg-[#2D6A4F] text-white py-3 rounded-full font-semibold hover:bg-[#E9A61A] hover:text-[#1C1A14] transition-colors duration-300"
              >
                Pay ₦{cartTotal.toLocaleString()}
              </button>

              <p className="text-center text-xs text-gray-400 mt-3">
                Secured by Paystack 🔒
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
