import { useState } from "react";
import useForm from "../hooks/useForm";

function OrderForm() {
  const { formData, handleChange, resetForm } = useForm({
    fullName: "",
    email: "",
    phone: "",
    course: "",
    paymentAmount: "",
    paymentMethod: "Bank Transfer",
    transactionId: "",
  });
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");
    setMessage("");

    if (!formData.course) {
      setError("Please select a course before submitting.");
      return;
    }

    const whatsappMessage = `Course enrollment request:%0AName: ${formData.fullName}%0AEmail: ${formData.email}%0APhone: ${formData.phone}%0ACourse: ${formData.course}%0APayment Method: ${formData.paymentMethod}%0APayment Amount: ${formData.paymentAmount}%0ATransaction ID: ${formData.transactionId}`;
    window.open(
      `https://wa.me/08103034205?text=${encodeURIComponent(whatsappMessage)}`,
      "_blank"
    );

    setMessage(
      "Thanks! Your course application has been prepared for WhatsApp. Please send the message to complete your payment notification."
    );
    resetForm();
  };

  return (
    <div className="bg-dark text-light p-6 rounded-lg shadow-lg max-w-md mx-auto">
      <h3 className="text-2xl font-bold mb-4">Apply for Your Course</h3>
      <p className="mb-6 text-sm text-slate-300">
        Fill the course application below and share your payment details via WhatsApp so we can confirm your enrollment.
      </p>

      {message && <p className="mb-4 text-sm text-emerald-300">{message}</p>}
      {error && <p className="mb-4 text-sm text-rose-300">{error}</p>}

      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text"
          name="fullName"
          placeholder="Full Name"
          value={formData.fullName}
          onChange={handleChange}
          className="w-full px-4 py-2 bg-secondary text-light rounded-lg border border-accent focus:outline-none focus:border-primary"
          required
        />

        <input
          type="email"
          name="email"
          placeholder="Email Address"
          value={formData.email}
          onChange={handleChange}
          className="w-full px-4 py-2 bg-secondary text-light rounded-lg border border-accent focus:outline-none focus:border-primary"
          required
        />

        <input
          type="tel"
          name="phone"
          placeholder="Phone Number"
          value={formData.phone}
          onChange={handleChange}
          className="w-full px-4 py-2 bg-secondary text-light rounded-lg border border-accent focus:outline-none focus:border-primary"
          required
        />

        <select
          name="course"
          value={formData.course}
          onChange={handleChange}
          className="w-full px-4 py-2 bg-secondary text-light rounded-lg border border-accent focus:outline-none focus:border-primary"
          required
        >
          <option value="">Select Course</option>
          <option value="Frontend Development">Frontend Development</option>
          <option value="Backend Development">Backend Development</option>
          <option value="React Development">React Development</option>
          <option value="Cybersecurity">Cybersecurity</option>
          <option value="UI/UX Design">UI/UX Design</option>
        </select>

        <input
          type="text"
          name="paymentAmount"
          placeholder="Payment Amount (e.g. 20000)"
          value={formData.paymentAmount}
          onChange={handleChange}
          className="w-full px-4 py-2 bg-secondary text-light rounded-lg border border-accent focus:outline-none focus:border-primary"
          required
        />

        <select
          name="paymentMethod"
          value={formData.paymentMethod}
          onChange={handleChange}
          className="w-full px-4 py-2 bg-secondary text-light rounded-lg border border-accent focus:outline-none focus:border-primary"
        >
          <option value="Bank Transfer">Bank Transfer</option>
          <option value="Mobile Money">Mobile Money</option>
          <option value="USSD">USSD</option>
          <option value="Credit Card">Credit Card</option>
          <option value="Cash">Cash</option>
        </select>

        <input
          type="text"
          name="transactionId"
          placeholder="Payment Transaction ID or Reference"
          value={formData.transactionId}
          onChange={handleChange}
          className="w-full px-4 py-2 bg-secondary text-light rounded-lg border border-accent focus:outline-none focus:border-primary"
          required
        />

        <button
          className="form-btn w-full py-4 rounded-lg font-bold hover:opacity-90 transition"
          type="submit"
        >
          Submit Application & Share Payment
        </button>
      </form>
    </div>
  );
}

export default OrderForm;