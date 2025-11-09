import { useEffect, useState } from "react";
import axios from "axios";
import { Users, Calendar, Bed, Activity, CheckCircle, XCircle, Clock } from "lucide-react";

function AdminDashboard() {
  const [appointments, setAppointments] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [beds, setBeds] = useState({ total: 0, available: 0, occupied: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    const token = localStorage.getItem("token");
    const config = {
      headers: { Authorization: `Bearer ${token}` }
    };

    try {
      const [appointmentsRes, doctorsRes, bedsRes] = await Promise.all([
        axios.get("http://localhost:5000/api/appointments/admin/all", config),
        axios.get("http://localhost:5000/api/doctors"),
        axios.get("http://localhost:5000/api/beds")
      ]);

      setAppointments(appointmentsRes.data);
      setDoctors(doctorsRes.data);
      setBeds(bedsRes.data);
      setLoading(false);
    } catch (error) {
      console.error("Error fetching data:", error);
      setLoading(false);
    }
  };

  const toggleDoctorAvailability = async (doctorId, currentStatus) => {
    const token = localStorage.getItem("token");
    try {
      await axios.put(
        `http://localhost:5000/api/doctors/${doctorId}/availability`,
        { available: !currentStatus },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      alert("Doctor availability updated!");
      fetchData();
    } catch (error) {
      alert("Failed to update doctor availability");
    }
  };

  const toggleBedStatus = async (bedId, currentStatus) => {
    const token = localStorage.getItem("token");
    try {
      await axios.put(
        `http://localhost:5000/api/beds/${bedId}/toggle`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );
      alert(`Bed marked as ${currentStatus ? "Available" : "Occupied"}!`);
      fetchData();
    } catch (error) {
      alert("Failed to update bed status");
      console.error(error);
    }
  };

  const updateAppointmentStatus = async (appointmentId, newStatus) => {
    const token = localStorage.getItem("token");
    try {
      await axios.put(
        `http://localhost:5000/api/appointments/${appointmentId}/status`,
        { status: newStatus },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      alert("Appointment status updated!");
      fetchData();
    } catch (error) {
      alert("Failed to update appointment status");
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
    <div className="bg-gray-50 min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Admin Dashboard</h1>
          <p className="text-gray-600">Manage hospital operations</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-md p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm mb-1">Total Appointments</p>
                <p className="text-3xl font-bold text-blue-600">{appointments.length}</p>
              </div>
              <div className="bg-blue-100 p-4 rounded-full">
                <Calendar className="text-blue-600" size={32} />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-md p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm mb-1">Total Doctors</p>
                <p className="text-3xl font-bold text-purple-600">{doctors.length}</p>
              </div>
              <div className="bg-purple-100 p-4 rounded-full">
                <Users className="text-purple-600" size={32} />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-md p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm mb-1">Available Beds</p>
                <p className="text-3xl font-bold text-green-600">{beds.available}</p>
              </div>
              <div className="bg-green-100 p-4 rounded-full">
                <Bed className="text-green-600" size={32} />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-md p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm mb-1">Occupied Beds</p>
                <p className="text-3xl font-bold text-red-600">{beds.occupied}</p>
              </div>
              <div className="bg-red-100 p-4 rounded-full">
                <Activity className="text-red-600" size={32} />
              </div>
            </div>
          </div>
        </div>

        {/* Appointments Section */}
        <div className="bg-white rounded-xl shadow-md p-6 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Recent Appointments</h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Patient</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Doctor</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Date & Time</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Status</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Actions</th>
                </tr>
              </thead>
              <tbody>
                {appointments.slice(0, 10).map((appointment) => (
                  <tr key={appointment._id} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="py-3 px-4">
                      <div>
                        <p className="font-semibold text-gray-900">{appointment.patientName}</p>
                        <p className="text-sm text-gray-600">{appointment.patientPhone}</p>
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <p className="font-semibold text-gray-900">{appointment.doctorId?.name}</p>
                      <p className="text-sm text-gray-600">{appointment.doctorId?.specialization}</p>
                    </td>
                    <td className="py-3 px-4">
                      <p className="text-gray-900">{new Date(appointment.appointmentDate).toLocaleDateString()}</p>
                      <p className="text-sm text-gray-600">{appointment.appointmentTime}</p>
                    </td>
                    <td className="py-3 px-4">
                      <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                        appointment.status === "Confirmed" ? "bg-green-100 text-green-700" :
                        appointment.status === "Pending" ? "bg-yellow-100 text-yellow-700" :
                        appointment.status === "Cancelled" ? "bg-red-100 text-red-700" :
                        "bg-blue-100 text-blue-700"
                      }`}>
                        {appointment.status}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      <select
                        value={appointment.status}
                        onChange={(e) => updateAppointmentStatus(appointment._id, e.target.value)}
                        className="px-3 py-1 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                      >
                        <option value="Pending">Pending</option>
                        <option value="Confirmed">Confirmed</option>
                        <option value="Completed">Completed</option>
                        <option value="Cancelled">Cancelled</option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Bed Management */}
        <div className="bg-white rounded-xl shadow-md p-6 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Manage Beds</h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Bed Number</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Ward</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Status</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Patient Info</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Actions</th>
                </tr>
              </thead>
              <tbody>
                {beds.beds?.slice(0, 20).map((bed) => (
                  <tr key={bed._id} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="py-3 px-4 font-semibold text-gray-900">{bed.bedNumber}</td>
                    <td className="py-3 px-4 text-gray-700">{bed.ward}</td>
                    <td className="py-3 px-4">
                      <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                        bed.isOccupied ? "bg-red-100 text-red-700" : "bg-green-100 text-green-700"
                      }`}>
                        {bed.isOccupied ? "Occupied" : "Available"}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      {bed.isOccupied && bed.patientName ? (
                        <div>
                          <p className="font-semibold text-gray-900">{bed.patientName}</p>
                          <p className="text-sm text-gray-600">ID: {bed.patientId}</p>
                        </div>
                      ) : (
                        <span className="text-gray-400">-</span>
                      )}
                    </td>
                    <td className="py-3 px-4">
                      <button
                        onClick={() => toggleBedStatus(bed._id, bed.isOccupied)}
                        className={`px-4 py-2 rounded-lg font-medium transition ${
                          bed.isOccupied
                            ? "bg-green-500 text-white hover:bg-green-600"
                            : "bg-red-500 text-white hover:bg-red-600"
                        }`}
                      >
                        {bed.isOccupied ? "Mark Available" : "Mark Occupied"}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Doctors Management */}
        <div className="bg-white rounded-xl shadow-md p-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Manage Doctors</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {doctors.map((doctor) => (
              <div key={doctor._id} className="border border-gray-200 rounded-xl p-4 hover:shadow-lg transition">
                <div className="flex items-center gap-4 mb-4">
                  <img
                    src={doctor.image}
                    alt={doctor.name}
                    className="w-16 h-16 rounded-full object-cover"
                  />
                  <div>
                    <h3 className="font-bold text-gray-900">{doctor.name}</h3>
                    <p className="text-sm text-blue-600">{doctor.specialization}</p>
                  </div>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                    doctor.available ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"
                  }`}>
                    {doctor.available ? "Available" : "Unavailable"}
                  </span>
                  
                  <button
                    onClick={() => toggleDoctorAvailability(doctor._id, doctor.available)}
                    className={`px-4 py-2 rounded-lg font-medium transition ${
                      doctor.available
                        ? "bg-red-500 text-white hover:bg-red-600"
                        : "bg-green-500 text-white hover:bg-green-600"
                    }`}
                  >
                    {doctor.available ? "Mark Unavailable" : "Mark Available"}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;
