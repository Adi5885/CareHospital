import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import { Star, Calendar, Clock, Award, Heart, Stethoscope, Activity, Users, Bed as BedIcon } from "lucide-react";
import BookingModal from "./BookingModal";

function Home() {
  const [doctors, setDoctors] = useState([]);
  const [stats, setStats] = useState({
    totalAppointments: 0,
    totalDoctors: 0,
    availableBeds: 0,
    occupiedBeds: 0,
    totalSpecializations: 0
  });
  const [availableBeds, setAvailableBeds] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const [showBookingModal, setShowBookingModal] = useState(false);

  useEffect(() => {
    // Fetch doctors
    axios
      .get("http://localhost:5000/api/doctors")
      .then((res) => {
        setDoctors(res.data.slice(0, 8)); // Show only first 8 doctors
        setLoading(false);
      })
      .catch((err) => {
        console.log(err);
        setLoading(false);
      });

    // Fetch real dashboard statistics
    axios
      .get("http://localhost:5000/api/stats/dashboard")
      .then((res) => {
        setStats(res.data);
      })
      .catch((err) => console.log(err));

    // Fetch all beds to show available ones
    axios
      .get("http://localhost:5000/api/beds")
      .then((res) => {
        const available = res.data.beds.filter(bed => !bed.isOccupied);
        setAvailableBeds(available);
      })
      .catch((err) => console.log(err));
  }, []);

  // Carousel state
  const [currentSlide, setCurrentSlide] = useState(0);
  
  const slides = [
    {
      image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=1200",
      title: "Welcome to CareHospital",
      subtitle: "Your Health, Our Priority",
      description: "Providing world-class medical care with compassion and expertise"
    },
    {
      image: "https://images.unsplash.com/photo-1538108149393-fbbd81895907?w=1200",
      title: "AI-Powered Symptom Checker",
      subtitle: "Smart Healthcare Solutions",
      description: "Get instant doctor recommendations based on your symptoms"
    },
    {
      image: "https://images.unsplash.com/photo-1631217868264-e5b90bb7e133?w=1200",
      title: "Expert Medical Team",
      subtitle: "10+ Specialized Doctors",
      description: "Book appointments with our experienced healthcare professionals"
    }
  ];

  // Auto-slide effect
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000); // Change slide every 5 seconds

    return () => clearInterval(timer);
  }, [slides.length]);

  return (
    <div className="bg-white">
      {/* Hero Carousel Section */}
      <div className="relative h-[600px] overflow-hidden">
        {/* Slides */}
        {slides.map((slide, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              index === currentSlide ? "opacity-100" : "opacity-0"
            }`}
          >
            {/* Background Image */}
            <div 
              className="absolute inset-0 bg-cover bg-center"
              style={{
                backgroundImage: `url('${slide.image}')`,
              }}
            >
              <div className="absolute inset-0 bg-gradient-to-r from-blue-600/95 to-cyan-500/95"></div>
            </div>
            
            {/* Content */}
            <div className="relative z-10 max-w-7xl mx-auto px-4 h-full flex items-center">
              <div className="text-white max-w-2xl animate-fadeIn">
                <h1 className="text-5xl md:text-6xl font-bold mb-6">
                  {slide.title}
                </h1>
                <p className="text-2xl md:text-3xl mb-4 text-cyan-200 font-semibold">
                  {slide.subtitle}
                </p>
                <p className="text-xl md:text-2xl mb-8 text-white/95">
                  {slide.description}
                </p>
                <div className="flex flex-wrap gap-4">
                  {index === 1 ? (
                    <Link to="/symptom-checker">
                      <button className="bg-gradient-to-r from-cyan-400 to-blue-500 text-white px-8 py-4 rounded-xl font-bold text-lg hover:shadow-2xl transition transform hover:scale-105 hover:from-cyan-300 hover:to-blue-400">
                        Try AI Symptom Checker →
                      </button>
                    </Link>
                  ) : (
                    <>
                      <Link to="/doctors">
                        <button className="bg-white text-blue-600 px-8 py-4 rounded-xl font-bold text-lg hover:bg-cyan-50 transition shadow-lg hover:shadow-2xl transform hover:scale-105">
                          Book Appointment
                        </button>
                      </Link>
                      <Link to="/beds">
                        <button className="bg-transparent border-3 border-white text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-white hover:text-blue-600 transition transform hover:scale-105">
                          Check Bed Availability
                        </button>
                      </Link>
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}

        {/* Carousel Indicators */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex gap-3 z-20">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`h-3 rounded-full transition-all ${
                index === currentSlide 
                  ? "w-12 bg-white" 
                  : "w-3 bg-white/50 hover:bg-white/75"
              }`}
            />
          ))}
        </div>

        {/* Navigation Arrows */}
        <button
          onClick={() => setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)}
          className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/20 hover:bg-white/40 text-white p-3 rounded-full transition z-20"
        >
          ←
        </button>
        <button
          onClick={() => setCurrentSlide((prev) => (prev + 1) % slides.length)}
          className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/20 hover:bg-white/40 text-white p-3 rounded-full transition z-20"
        >
          →
        </button>
      </div>

      {/* Why Choose Us Section */}
      <div className="bg-gradient-to-br from-white to-blue-50 py-12 shadow-2xl -mt-20 relative z-20 mx-4 md:mx-8 rounded-3xl border border-blue-100">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent mb-8">
            Why Choose CareHospital?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="text-center group">
              <div className="bg-gradient-to-br from-blue-500 to-cyan-500 w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-3 shadow-lg group-hover:scale-110 transition-transform">
                <Award className="text-white" size={36} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                Award Winning
              </h3>
              <p className="text-gray-600 text-sm">Best Hospital - National Healthcare Awards 2024</p>
            </div>
            
            <div className="text-center group">
              <div className="bg-gradient-to-br from-green-500 to-emerald-500 w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-3 shadow-lg group-hover:scale-110 transition-transform">
                <Users className="text-white" size={36} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                Expert Team
              </h3>
              <p className="text-gray-600 text-sm">Highly qualified doctors with 10+ years experience</p>
            </div>
            
            <div className="text-center group">
              <div className="bg-gradient-to-br from-purple-500 to-pink-500 w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-3 shadow-lg group-hover:scale-110 transition-transform">
                <Heart className="text-white" size={36} fill="currentColor" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                24/7 Care
              </h3>
              <p className="text-gray-600 text-sm">Round-the-clock emergency and critical care services</p>
            </div>
            
            <div className="text-center group">
              <div className="bg-gradient-to-br from-orange-500 to-amber-500 w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-3 shadow-lg group-hover:scale-110 transition-transform">
                <Stethoscope className="text-white" size={36} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                Modern Equipment
              </h3>
              <p className="text-gray-600 text-sm">State-of-the-art medical technology and facilities</p>
            </div>
          </div>
        </div>
      </div>

      {/* Services Section */}
      <div className="py-16 bg-gradient-to-b from-white to-blue-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-5xl font-bold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent mb-4">Our Services</h2>
            <p className="text-gray-700 text-xl">Comprehensive healthcare services for you and your family</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-blue-100">
              <div className="bg-gradient-to-br from-blue-500 to-cyan-500 w-20 h-20 rounded-2xl flex items-center justify-center mb-6 shadow-lg">
                <Stethoscope className="text-white" size={36} />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">General Consultation</h3>
              <p className="text-gray-600 leading-relaxed">Expert medical consultation for all your health concerns with experienced physicians.</p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-red-100">
              <div className="bg-gradient-to-br from-red-500 to-pink-500 w-20 h-20 rounded-2xl flex items-center justify-center mb-6 shadow-lg">
                <Heart className="text-white" size={36} fill="currentColor" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Emergency Care</h3>
              <p className="text-gray-600 leading-relaxed">24/7 emergency services with state-of-the-art facilities and rapid response team.</p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-green-100">
              <div className="bg-gradient-to-br from-green-500 to-emerald-500 w-20 h-20 rounded-2xl flex items-center justify-center mb-6 shadow-lg">
                <Activity className="text-white" size={36} />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Specialized Treatment</h3>
              <p className="text-gray-600 leading-relaxed">Advanced treatment options across multiple specializations with modern equipment.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Doctors Section */}
      <div className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-5xl font-bold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent mb-4">Meet Our Doctors</h2>
            <p className="text-gray-700 text-xl">Experienced medical professionals dedicated to your health</p>
          </div>

          {loading ? (
            <div className="flex justify-center items-center py-20">
              <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-blue-600"></div>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {doctors.map((doctor) => (
                  <div
                    key={doctor._id}
                    className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden group border border-blue-100 transform hover:-translate-y-2"
                  >
                    <Link to={`/doctors/${doctor._id}`}>
                      {/* Doctor Image */}
                      <div className="relative h-64 overflow-hidden bg-gradient-to-br from-blue-50 to-cyan-50">
                        <img
                          src={doctor.image}
                          alt={doctor.name}
                          className="h-full w-full object-cover group-hover:scale-110 transition-transform duration-500"
                        />
                        
                        {/* Availability Badge */}
                        <div className={`absolute top-3 right-3 px-4 py-2 rounded-full text-sm font-bold shadow-lg ${
                          doctor.available 
                            ? "bg-gradient-to-r from-green-500 to-emerald-500 text-white" 
                            : "bg-gradient-to-r from-red-500 to-pink-500 text-white"
                        }`}>
                          {doctor.available ? "✓ Available" : "✗ Unavailable"}
                        </div>
                      </div>

                      {/* Doctor Info */}
                      <div className="p-5">
                        <h3 className="text-xl font-bold text-gray-900 mb-1">
                          {doctor.name}
                        </h3>
                        
                        <p className="text-transparent bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text font-bold mb-2">
                          {doctor.specialization}
                        </p>

                        {/* Experience & Rating */}
                        <div className="flex items-center justify-between mb-3">
                          <div className="flex items-center gap-1 text-sm text-gray-600">
                            <Award size={16} className="text-blue-600" />
                            <span>{doctor.experience} years</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Star size={16} className="fill-yellow-400 text-yellow-400" />
                            <span className="text-sm font-semibold">{doctor.rating}</span>
                          </div>
                        </div>

                        {/* Consultation Fee */}
                        <div className="flex items-center justify-between mb-4 bg-blue-50 p-3 rounded-lg">
                          <span className="text-sm text-gray-700 font-medium">Consultation</span>
                          <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
                            ₹{doctor.consultationFee}
                          </span>
                        </div>

                        {/* Book Button */}
                        <button
                          onClick={(e) => {
                            e.preventDefault();
                            if (doctor.available) {
                              setSelectedDoctor(doctor);
                              setShowBookingModal(true);
                            }
                          }}
                          disabled={!doctor.available}
                          className={`w-full py-3 rounded-xl font-bold transition-all duration-300 flex items-center justify-center gap-2 ${
                            doctor.available
                              ? "bg-gradient-to-r from-blue-600 to-cyan-600 text-white hover:shadow-xl hover:from-blue-500 hover:to-cyan-500 transform hover:scale-105"
                              : "bg-gray-300 text-gray-500 cursor-not-allowed"
                          }`}
                        >
                          <Calendar size={20} />
                          {doctor.available ? "Book Now" : "Unavailable"}
                        </button>
                      </div>
                    </Link>
                  </div>
                ))}
              </div>

              {/* View All Doctors Button */}
              <div className="text-center mt-12">
                <Link to="/doctors">
                  <button className="bg-gradient-to-r from-blue-600 to-cyan-600 text-white px-10 py-5 rounded-xl font-bold text-xl hover:shadow-2xl transition transform hover:scale-105 hover:from-blue-500 hover:to-cyan-500">
                    View All Doctors →
                  </button>
                </Link>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Available Beds Section */}
      <div className="py-16 bg-gradient-to-b from-white to-green-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-5xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent mb-4">
              Available Beds
            </h2>
            <p className="text-gray-700 text-xl">
              {availableBeds.length} beds currently available for admission
            </p>
          </div>

          {availableBeds.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {availableBeds.map((bed) => (
                <div
                  key={bed._id}
                  className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 p-6 border-2 border-green-200 transform hover:-translate-y-2"
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="bg-gradient-to-br from-green-500 to-emerald-500 w-16 h-16 rounded-2xl flex items-center justify-center shadow-lg">
                      <BedIcon className="text-white" size={32} />
                    </div>
                    <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-bold">
                      Available
                    </span>
                  </div>
                  
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">
                    Bed {bed.bedNumber}
                  </h3>
                  
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">Ward:</span>
                      <span className="font-semibold text-gray-900">{bed.ward}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">Status:</span>
                      <span className="font-semibold text-green-600">Ready</span>
                    </div>
                  </div>

                  <Link to="/beds">
                    <button className="w-full mt-4 bg-gradient-to-r from-green-600 to-emerald-600 text-white py-3 rounded-xl font-bold hover:shadow-xl transition-all transform hover:scale-105">
                      View Details
                    </button>
                  </Link>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <div className="bg-red-100 rounded-2xl p-8 inline-block">
                <BedIcon className="text-red-600 mx-auto mb-4" size={64} />
                <p className="text-2xl font-bold text-red-600">No Beds Available</p>
                <p className="text-gray-600 mt-2">All beds are currently occupied. Please check back later.</p>
              </div>
            </div>
          )}

          <div className="text-center mt-12">
            <Link to="/beds">
              <button className="bg-gradient-to-r from-green-600 to-emerald-600 text-white px-10 py-5 rounded-xl font-bold text-xl hover:shadow-2xl transition transform hover:scale-105">
                View All Beds →
              </button>
            </Link>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-gradient-to-r from-blue-500 via-cyan-500 to-blue-600 py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmZmZmYiIGZpbGwtb3BhY2l0eT0iMC4xIj48cGF0aCBkPSJNMzYgMzRjMC0yLjIxLTEuNzktNC00LTRzLTQgMS43OS00IDQgMS43OSA0IDQgNCA0LTEuNzkgNC00em0wLTEwYzAtMi4yMS0xLjc5LTQtNC00cy00IDEuNzktNCA0IDEuNzkgNCA0IDQgNC0xLjc5IDQtNHoiLz48L2c+PC9nPjwvc3ZnPg==')] opacity-20"></div>
        <div className="max-w-7xl mx-auto px-4 text-center relative z-10">
          <h2 className="text-5xl font-bold text-white mb-6">
            Need Medical Assistance?
          </h2>
          <p className="text-2xl text-white/95 mb-10">
            Our team is available 24/7 to help you with any medical emergency
          </p>
          <div className="flex flex-wrap justify-center gap-6">
            <a href="tel:+919075351475">
              <button className="bg-white text-blue-600 px-10 py-5 rounded-xl font-bold text-xl hover:bg-cyan-50 transition shadow-2xl transform hover:scale-105">
                📞 Call Emergency: +91 9075351475
              </button>
            </a>
            <Link to="/doctors">
              <button className="bg-transparent border-3 border-white text-white px-10 py-5 rounded-xl font-bold text-xl hover:bg-white hover:text-blue-600 transition shadow-2xl transform hover:scale-105">
                📅 Book Appointment
              </button>
            </Link>
          </div>
        </div>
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

export default Home;
