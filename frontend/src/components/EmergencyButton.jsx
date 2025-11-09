import { useState } from "react";
import { AlertCircle, Phone, X, MapPin, Ambulance } from "lucide-react";

function EmergencyButton() {
  const [showModal, setShowModal] = useState(false);

  return (
    <>
      {/* Floating Emergency Button */}
      <button
        onClick={() => setShowModal(true)}
        className="fixed bottom-6 right-6 bg-red-600 hover:bg-red-700 text-white p-4 rounded-full shadow-2xl z-50 animate-pulse hover:animate-none transition-all group"
        title="Emergency SOS"
      >
        <AlertCircle size={32} className="group-hover:scale-110 transition-transform" />
      </button>

      {/* Emergency Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-md w-full shadow-2xl animate-fadeIn">
            {/* Header */}
            <div className="bg-red-600 text-white p-6 rounded-t-2xl flex justify-between items-center">
              <div className="flex items-center gap-3">
                <AlertCircle size={32} />
                <div>
                  <h2 className="text-2xl font-bold">Emergency SOS</h2>
                  <p className="text-red-100 text-sm">Quick access to emergency services</p>
                </div>
              </div>
              <button
                onClick={() => setShowModal(false)}
                className="bg-white bg-opacity-20 hover:bg-opacity-30 rounded-full p-2 transition"
              >
                <X size={24} />
              </button>
            </div>

            {/* Content */}
            <div className="p-6 space-y-4">
              {/* Ambulance */}
              <a href="tel:108">
                <button className="w-full bg-red-600 hover:bg-red-700 text-white p-4 rounded-xl font-bold text-lg transition flex items-center justify-between group">
                  <div className="flex items-center gap-3">
                    <Ambulance size={28} />
                    <div className="text-left">
                      <p className="text-sm opacity-90">Call Ambulance</p>
                      <p className="text-xl">108</p>
                    </div>
                  </div>
                  <Phone size={24} className="group-hover:scale-110 transition-transform" />
                </button>
              </a>

              {/* Hospital Emergency */}
              <a href="tel:+919075351475">
                <button className="w-full bg-blue-600 hover:bg-blue-700 text-white p-4 rounded-xl font-bold text-lg transition flex items-center justify-between group">
                  <div className="flex items-center gap-3">
                    <Phone size={28} />
                    <div className="text-left">
                      <p className="text-sm opacity-90">Hospital Emergency</p>
                      <p className="text-xl">+91 9075351475</p>
                    </div>
                  </div>
                  <Phone size={24} className="group-hover:scale-110 transition-transform" />
                </button>
              </a>

              {/* Police */}
              <a href="tel:100">
                <button className="w-full bg-gray-800 hover:bg-gray-900 text-white p-4 rounded-xl font-bold text-lg transition flex items-center justify-between group">
                  <div className="flex items-center gap-3">
                    <AlertCircle size={28} />
                    <div className="text-left">
                      <p className="text-sm opacity-90">Police Emergency</p>
                      <p className="text-xl">100</p>
                    </div>
                  </div>
                  <Phone size={24} className="group-hover:scale-110 transition-transform" />
                </button>
              </a>

              {/* Location */}
              <div className="bg-gray-50 p-4 rounded-xl">
                <div className="flex items-start gap-3">
                  <MapPin className="text-blue-600 flex-shrink-0" size={24} />
                  <div>
                    <p className="font-semibold text-gray-900 mb-1">Hospital Location</p>
                    <p className="text-sm text-gray-600">
                      123 Medical Street, Healthcare District<br />
                      City, State - 123456
                    </p>
                    <a 
                      href="https://maps.google.com" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-blue-600 text-sm font-semibold hover:underline mt-2 inline-block"
                    >
                      Open in Maps →
                    </a>
                  </div>
                </div>
              </div>

              {/* Warning */}
              <div className="bg-orange-50 border-l-4 border-orange-500 p-4 rounded">
                <p className="text-orange-900 text-sm">
                  <strong>⚠️ Important:</strong> For life-threatening emergencies, 
                  call 108 immediately. Do not wait!
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default EmergencyButton;
