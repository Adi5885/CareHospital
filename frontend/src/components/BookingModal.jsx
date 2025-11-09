import { useState } from "react";
import { X, Calendar, Clock, User, Phone, Mail, FileText } from "lucide-react";
import axios from "axios";

function BookingModal({ doctor, onClose }) {
  const [step, setStep] = useState(1); // 1: Form, 2: Payment
  const [formData, setFormData] = useState({
    patientName: "",
    patientEmail: "",
    patientPhone: "",
    appointmentDate: "",
    appointmentTime: "",
    symptoms: "",
  });
  const [appointmentId, setAppointmentId] = useState(null);

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const token = localStorage.getItem("token");
    
    if (!token) {
      alert("Please login to book an appointment");
      window.location.href = "/login";
      return;
    }
    
    try {
      const response = await axios.post(
        "http://localhost:5000/api/appointments",
        {
          ...formData,
          doctorId: doctor._id,
        },
        {
          headers: { Authorization: `Bearer ${token}` }
        }
      );
      
      setAppointmentId(response.data._id);
      setStep(2); // Move to payment step
    } catch (error) {
      console.error("Error booking appointment:", error);
      if (error.response?.status === 401) {
        alert("Session expired. Please login again.");
        window.location.href = "/login";
      } else {
        alert("Failed to book appointment. Please try again.");
      }
    }
  };

  const handlePaymentComplete = () => {
    alert("Payment successful! Your appointment is confirmed.");
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-gradient-to-r from-blue-600 to-cyan-600 text-white p-6 rounded-t-2xl flex justify-between items-center">
          <div>
            <h2 className="text-2xl font-bold">
              {step === 1 ? "Book Appointment" : "Payment"}
            </h2>
            <p className="text-blue-100">
              {step === 1 ? `with ${doctor.name}` : "Complete your payment"}
            </p>
          </div>
          <button
            onClick={onClose}
            className="bg-white bg-opacity-20 hover:bg-opacity-30 rounded-full p-2 transition"
          >
            <X size={24} />
          </button>
        </div>

        {/* Step 1: Booking Form */}
        {step === 1 && (
          <form onSubmit={handleSubmit} className="p-6">
            {/* Doctor Info */}
            <div className="bg-blue-50 rounded-xl p-4 mb-6">
              <div className="flex items-center gap-4">
                <img
                  src={doctor.image}
                  alt={doctor.name}
                  className="w-20 h-20 rounded-full object-cover"
                />
                <div>
                  <h3 className="text-xl font-bold text-gray-900">{doctor.name}</h3>
                  <p className="text-blue-600 font-semibold">{doctor.specialization}</p>
                  <p className="text-gray-600">{doctor.qualification}</p>
                  <p className="text-lg font-bold text-blue-600 mt-1">
                    Consultation Fee: ₹{doctor.consultationFee}
                  </p>
                </div>
              </div>
            </div>

            {/* Form Fields */}
            <div className="space-y-4">
              <div>
                <label className="flex items-center gap-2 text-gray-700 font-medium mb-2">
                  <User size={18} />
                  Patient Name *
                </label>
                <input
                  type="text"
                  name="patientName"
                  value={formData.patientName}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Enter your full name"
                />
              </div>

              <div>
                <label className="flex items-center gap-2 text-gray-700 font-medium mb-2">
                  <Mail size={18} />
                  Email *
                </label>
                <input
                  type="email"
                  name="patientEmail"
                  value={formData.patientEmail}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="your.email@example.com"
                />
              </div>

              <div>
                <label className="flex items-center gap-2 text-gray-700 font-medium mb-2">
                  <Phone size={18} />
                  Phone Number *
                </label>
                <input
                  type="tel"
                  name="patientPhone"
                  value={formData.patientPhone}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="+91 98765 43210"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="flex items-center gap-2 text-gray-700 font-medium mb-2">
                    <Calendar size={18} />
                    Appointment Date *
                  </label>
                  <input
                    type="date"
                    name="appointmentDate"
                    value={formData.appointmentDate}
                    onChange={handleInputChange}
                    required
                    min={new Date().toISOString().split('T')[0]}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div>
                  <label className="flex items-center gap-2 text-gray-700 font-medium mb-2">
                    <Clock size={18} />
                    Appointment Time *
                  </label>
                  <select
                    name="appointmentTime"
                    value={formData.appointmentTime}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="">Select time</option>
                    <option value="09:00 AM">09:00 AM</option>
                    <option value="10:00 AM">10:00 AM</option>
                    <option value="11:00 AM">11:00 AM</option>
                    <option value="12:00 PM">12:00 PM</option>
                    <option value="02:00 PM">02:00 PM</option>
                    <option value="03:00 PM">03:00 PM</option>
                    <option value="04:00 PM">04:00 PM</option>
                    <option value="05:00 PM">05:00 PM</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="flex items-center gap-2 text-gray-700 font-medium mb-2">
                  <FileText size={18} />
                  Symptoms / Reason for Visit
                </label>
                <textarea
                  name="symptoms"
                  value={formData.symptoms}
                  onChange={handleInputChange}
                  rows="3"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Describe your symptoms or reason for consultation..."
                />
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full mt-6 bg-gradient-to-r from-blue-600 to-cyan-600 text-white py-4 rounded-lg font-bold text-lg hover:shadow-xl transition"
            >
              Proceed to Payment
            </button>
          </form>
        )}

        {/* Step 2: Payment */}
        {step === 2 && (
          <div className="p-6">
            <div className="text-center mb-6">
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Calendar className="text-green-600" size={32} />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">
                Appointment Booked!
              </h3>
              <p className="text-gray-600">
                Complete payment to confirm your appointment
              </p>
            </div>

            {/* Appointment Summary */}
            <div className="bg-gray-50 rounded-xl p-6 mb-6">
              <h4 className="font-bold text-gray-900 mb-4">Appointment Details</h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Doctor:</span>
                  <span className="font-semibold">{doctor.name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Patient:</span>
                  <span className="font-semibold">{formData.patientName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Date:</span>
                  <span className="font-semibold">{formData.appointmentDate}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Time:</span>
                  <span className="font-semibold">{formData.appointmentTime}</span>
                </div>
                <hr className="my-3" />
                <div className="flex justify-between text-lg">
                  <span className="font-bold text-gray-900">Total Amount:</span>
                  <span className="font-bold text-blue-600">₹{doctor.consultationFee}</span>
                </div>
              </div>
            </div>

            {/* PhonePe QR Code */}
            <div className="bg-white border-2 border-gray-200 rounded-xl p-6 text-center">
              <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-10 h-10 text-purple-600" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-1-13h2v6h-2zm0 8h2v2h-2z"/>
                </svg>
              </div>
              <h4 className="text-xl font-bold text-purple-600 mb-2">PhonePe</h4>
              <p className="text-gray-600 mb-4">ACCEPTED HERE</p>
              <p className="text-sm text-gray-600 mb-4">Scan any QR using PhonePe App</p>
              
              {/* QR Code Placeholder */}
              <div className="bg-white border-2 border-gray-300 rounded-lg p-4 inline-block mb-4">
                <div className="w-64 h-64 bg-gray-100 flex items-center justify-center">
                  <div className="text-center">
                    <svg className="w-48 h-48 mx-auto" viewBox="0 0 100 100">
                      <rect width="100" height="100" fill="white"/>
                      <rect x="10" y="10" width="15" height="15" fill="black"/>
                      <rect x="75" y="10" width="15" height="15" fill="black"/>
                      <rect x="10" y="75" width="15" height="15" fill="black"/>
                      <rect x="30" y="20" width="5" height="5" fill="black"/>
                      <rect x="40" y="20" width="5" height="5" fill="black"/>
                      <rect x="50" y="20" width="5" height="5" fill="black"/>
                      <rect x="60" y="20" width="5" height="5" fill="black"/>
                      <rect x="20" y="30" width="5" height="5" fill="black"/>
                      <rect x="30" y="40" width="5" height="5" fill="black"/>
                      <rect x="40" y="50" width="5" height="5" fill="black"/>
                      <rect x="50" y="40" width="5" height="5" fill="black"/>
                      <rect x="60" y="30" width="5" height="5" fill="black"/>
                      <rect x="70" y="40" width="5" height="5" fill="black"/>
                      <rect x="30" y="60" width="5" height="5" fill="black"/>
                      <rect x="40" y="70" width="5" height="5" fill="black"/>
                      <rect x="50" y="60" width="5" height="5" fill="black"/>
                      <rect x="60" y="70" width="5" height="5" fill="black"/>
                      <circle cx="50" cy="50" r="8" fill="black"/>
                    </svg>
                    <p className="text-xs text-gray-500 mt-2">Sample QR Code</p>
                  </div>
                </div>
              </div>
              
              <p className="font-semibold text-gray-900 mb-6">CareHospital</p>
              
              <button
                onClick={handlePaymentComplete}
                className="w-full bg-gradient-to-r from-green-600 to-green-500 text-white py-4 rounded-lg font-bold text-lg hover:shadow-xl transition"
              >
                Payment Completed
              </button>
              
              <p className="text-xs text-gray-500 mt-4">
                ©2024, All rights reserved, PhonePe Internet Pvt. Ltd.
              </p>
            </div>

            <p className="text-center text-sm text-gray-600 mt-4">
              After payment, you'll receive a confirmation email and SMS
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default BookingModal;
