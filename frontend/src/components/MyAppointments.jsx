import { useEffect, useState } from "react";
import axios from "axios";
import { Calendar, Clock, User, Phone, Mail, FileText } from "lucide-react";

function MyAppointments() {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAppointments();
  }, []);

  const fetchAppointments = async () => {
    const token = localStorage.getItem("token");
    
    if (!token) {
      alert("Please login to view your appointments");
      return;
    }

    try {
      const response = await axios.get(
        "http://localhost:5000/api/appointments/my-appointments",
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setAppointments(response.data);
      setLoading(false);
    } catch (error) {
      console.error("Error fetching appointments:", error);
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="bg-gradient-to-br from-blue-50 to-cyan-50 min-h-screen py-8">
      <div className="max-w-6xl mx-auto px-4">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">My Appointments</h1>
          <p className="text-gray-600">View and manage your medical appointments</p>
        </div>

        {/* Appointments List */}
        {appointments.length === 0 ? (
          <div className="bg-white rounded-xl shadow-md p-12 text-center">
            <Calendar className="mx-auto text-gray-400 mb-4" size={64} />
            <h3 className="text-2xl font-bold text-gray-900 mb-2">No Appointments Yet</h3>
            <p className="text-gray-600 mb-6">You haven't booked any appointments</p>
            <a href="/doctors">
              <button className="bg-gradient-to-r from-blue-600 to-cyan-600 text-white px-8 py-3 rounded-lg font-bold hover:shadow-xl transition">
                Book an Appointment
              </button>
            </a>
          </div>
        ) : (
          <div className="space-y-6">
            {appointments.map((appointment) => (
              <div key={appointment._id} className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition">
                <div className="p-6">
                  <div className="flex flex-col md:flex-row gap-6">
                    {/* Doctor Info */}
                    <div className="flex items-center gap-4">
                      <img
                        src={appointment.doctorId?.image}
                        alt={appointment.doctorId?.name}
                        className="w-24 h-24 rounded-full object-cover"
                      />
                      <div>
                        <h3 className="text-xl font-bold text-gray-900">{appointment.doctorId?.name}</h3>
                        <p className="text-blue-600 font-semibold">{appointment.doctorId?.specialization}</p>
                        <p className="text-sm text-gray-600">{appointment.doctorId?.qualification}</p>
                      </div>
                    </div>

                    {/* Appointment Details */}
                    <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <div className="flex items-center gap-2 text-gray-600 mb-2">
                          <Calendar size={18} className="text-blue-600" />
                          <span className="font-semibold">Date:</span>
                          <span>{new Date(appointment.appointmentDate).toLocaleDateString()}</span>
                        </div>
                        <div className="flex items-center gap-2 text-gray-600 mb-2">
                          <Clock size={18} className="text-blue-600" />
                          <span className="font-semibold">Time:</span>
                          <span>{appointment.appointmentTime}</span>
                        </div>
                        <div className="flex items-center gap-2 text-gray-600 mb-2">
                          <Phone size={18} className="text-blue-600" />
                          <span className="font-semibold">Phone:</span>
                          <span>{appointment.patientPhone}</span>
                        </div>
                      </div>

                      <div>
                        <div className="flex items-center gap-2 text-gray-600 mb-2">
                          <Mail size={18} className="text-blue-600" />
                          <span className="font-semibold">Email:</span>
                          <span className="text-sm">{appointment.patientEmail}</span>
                        </div>
                        {appointment.symptoms && (
                          <div className="flex items-start gap-2 text-gray-600 mb-2">
                            <FileText size={18} className="text-blue-600 mt-1" />
                            <div>
                              <span className="font-semibold">Symptoms:</span>
                              <p className="text-sm">{appointment.symptoms}</p>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Status & Fee */}
                    <div className="flex flex-col items-end justify-between">
                      <span className={`px-4 py-2 rounded-full text-sm font-bold ${
                        appointment.status === "Confirmed" ? "bg-green-100 text-green-700" :
                        appointment.status === "Pending" ? "bg-yellow-100 text-yellow-700" :
                        appointment.status === "Cancelled" ? "bg-red-100 text-red-700" :
                        "bg-blue-100 text-blue-700"
                      }`}>
                        {appointment.status}
                      </span>
                      
                      <div className="text-right mt-4">
                        <p className="text-sm text-gray-600">Consultation Fee</p>
                        <p className="text-2xl font-bold text-blue-600">₹{appointment.consultationFee}</p>
                        <span className={`text-xs px-2 py-1 rounded-full ${
                          appointment.paymentStatus === "Paid" 
                            ? "bg-green-100 text-green-700" 
                            : "bg-orange-100 text-orange-700"
                        }`}>
                          {appointment.paymentStatus}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Booking Date */}
                  <div className="mt-4 pt-4 border-t border-gray-200">
                    <p className="text-sm text-gray-500">
                      Booked on: {new Date(appointment.createdAt).toLocaleString()}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default MyAppointments;
