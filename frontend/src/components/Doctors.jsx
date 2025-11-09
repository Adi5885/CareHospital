import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Star, Calendar, Clock, Award } from "lucide-react";
import BookingModal from "./BookingModal";
import { doctorService } from "../api/services";
import { toast } from "react-toastify";

function Doctors() {
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const [showBookingModal, setShowBookingModal] = useState(false);

  useEffect(() => {
    fetchDoctors();
  }, []);

  const fetchDoctors = async () => {
    try {
      const { data } = await doctorService.getAllDoctors();
      setDoctors(data);
    } catch (error) {
      console.error(error);
      toast.error("Failed to load doctors");
    } finally {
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
      <div className="max-w-7xl mx-auto px-4">
        {/* Header Section */}
        <div className="mb-8 text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Our Expert Doctors
          </h1>
          <p className="text-gray-600 text-lg">
            Book appointments with our experienced medical professionals
          </p>
        </div>

        {/* Doctors Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {doctors.map((doctor) => (
            <div
              key={doctor._id}
              className="bg-white rounded-2xl shadow-md hover:shadow-2xl transition-all duration-300 overflow-hidden group"
            >
              <Link to={`/doctors/${doctor._id}`}>
                {/* Doctor Image */}
                <div className="relative h-64 overflow-hidden bg-gradient-to-br from-blue-100 to-cyan-100">
                  <img
                    src={doctor.image}
                    alt={doctor.name}
                    className="h-full w-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  
                  {/* Availability Badge */}
                  <div className={`absolute top-3 right-3 px-3 py-1 rounded-full text-sm font-bold ${
                    doctor.available 
                      ? "bg-green-500 text-white" 
                      : "bg-red-500 text-white"
                  }`}>
                    {doctor.available ? "Available" : "Unavailable"}
                  </div>
                </div>

                {/* Doctor Info */}
                <div className="p-5">
                  <h2 className="text-xl font-bold text-gray-900 mb-1">
                    {doctor.name}
                  </h2>
                  
                  <p className="text-blue-600 font-semibold mb-2">
                    {doctor.specialization}
                  </p>

                  <p className="text-sm text-gray-600 mb-3">
                    {doctor.qualification}
                  </p>

                  {/* Experience & Rating */}
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-1 text-sm text-gray-600">
                      <Award size={16} className="text-blue-600" />
                      <span>{doctor.experience} years exp.</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Star size={16} className="fill-yellow-400 text-yellow-400" />
                      <span className="text-sm font-semibold">{doctor.rating}</span>
                    </div>
                  </div>

                  {/* Availability Time */}
                  <div className="flex items-center gap-2 text-sm text-gray-600 mb-3">
                    <Clock size={16} className="text-blue-600" />
                    <span>{doctor.availableTime}</span>
                  </div>

                  {/* Consultation Fee */}
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-sm text-gray-600">Consultation Fee</span>
                    <span className="text-xl font-bold text-blue-600">
                      ₹{doctor.consultationFee}
                    </span>
                  </div>

                  {/* Book Appointment Button */}
                  <button
                    onClick={(e) => {
                      e.preventDefault();
                      if (doctor.available) {
                        setSelectedDoctor(doctor);
                        setShowBookingModal(true);
                      } else {
                        alert("Doctor is currently unavailable");
                      }
                    }}
                    disabled={!doctor.available}
                    className={`w-full py-2.5 rounded-lg font-medium transition-all duration-300 flex items-center justify-center gap-2 ${
                      doctor.available
                        ? "bg-gradient-to-r from-blue-600 to-cyan-600 text-white hover:shadow-lg"
                        : "bg-gray-300 text-gray-500 cursor-not-allowed"
                    }`}
                  >
                    <Calendar size={18} />
                    {doctor.available ? "Book Appointment" : "Unavailable"}
                  </button>
                </div>
              </Link>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {doctors.length === 0 && !loading && (
          <div className="text-center py-16">
            <p className="text-gray-500 text-lg">No doctors available</p>
          </div>
        )}
      </div>

      {/* Booking Modal */}
      {showBookingModal && selectedDoctor && (
        <BookingModal
          doctor={selectedDoctor}
          onClose={() => {
            setShowBookingModal(false);
            setSelectedDoctor(null);
          }}
        />
      )}
    </div>
  );
}

export default Doctors;
