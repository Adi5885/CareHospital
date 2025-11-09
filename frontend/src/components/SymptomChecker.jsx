import { useState } from "react";
import { Search, AlertCircle, CheckCircle, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

function SymptomChecker() {
  const [symptoms, setSymptoms] = useState("");
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);

  const symptomDatabase = {
    "fever": ["General Physician", "Pediatrician"],
    "headache": ["Neurologist", "General Physician"],
    "chest pain": ["Cardiologist"],
    "stomach pain": ["General Physician", "Gastroenterologist"],
    "skin rash": ["Dermatologist"],
    "tooth pain": ["Dentist"],
    "anxiety": ["Psychiatrist"],
    "depression": ["Psychiatrist"],
    "back pain": ["Orthopedic Surgeon"],
    "joint pain": ["Orthopedic Surgeon"],
    "eye problem": ["Ophthalmologist"],
    "pregnancy": ["Gynecologist"],
    "child": ["Pediatrician"],
    "heart": ["Cardiologist"],
    "brain": ["Neurologist"],
    "bone": ["Orthopedic Surgeon"],
  };

  const checkSymptoms = () => {
    setLoading(true);
    
    setTimeout(() => {
      const lowerSymptoms = symptoms.toLowerCase();
      const matchedSpecializations = new Set();
      
      Object.keys(symptomDatabase).forEach(keyword => {
        if (lowerSymptoms.includes(keyword)) {
          symptomDatabase[keyword].forEach(spec => matchedSpecializations.add(spec));
        }
      });

      if (matchedSpecializations.size === 0) {
        setResults({
          found: false,
          message: "We recommend consulting a General Physician for your symptoms."
        });
      } else {
        setResults({
          found: true,
          specializations: Array.from(matchedSpecializations)
        });
      }
      
      setLoading(false);
    }, 1500);
  };

  return (
    <div className="bg-gradient-to-br from-blue-50 to-cyan-50 min-h-screen py-8">
      <div className="max-w-4xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="bg-blue-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
            <AlertCircle className="text-blue-600" size={40} />
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            AI Symptom Checker
          </h1>
          <p className="text-gray-600 text-lg">
            Describe your symptoms and we'll suggest the right specialist
          </p>
          <p className="text-sm text-orange-600 mt-2">
            ⚠️ This is not a diagnosis. Please consult a doctor for proper medical advice.
          </p>
        </div>

        {/* Input Section */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
          <label className="block text-gray-700 font-semibold mb-3 text-lg">
            What symptoms are you experiencing?
          </label>
          <textarea
            value={symptoms}
            onChange={(e) => setSymptoms(e.target.value)}
            placeholder="Example: I have a severe headache, fever, and feeling dizzy..."
            className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            rows="5"
          />
          
          <button
            onClick={checkSymptoms}
            disabled={!symptoms.trim() || loading}
            className="w-full mt-4 bg-gradient-to-r from-blue-600 to-cyan-600 text-white py-4 rounded-lg font-bold text-lg hover:shadow-xl transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {loading ? (
              <>
                <div className="animate-spin rounded-full h-6 w-6 border-t-2 border-white"></div>
                Analyzing...
              </>
            ) : (
              <>
                <Search size={24} />
                Check Symptoms
              </>
            )}
          </button>
        </div>

        {/* Results Section */}
        {results && (
          <div className="bg-white rounded-2xl shadow-xl p-8 animate-fadeIn">
            {results.found ? (
              <>
                <div className="flex items-center gap-3 mb-6">
                  <div className="bg-green-100 p-3 rounded-full">
                    <CheckCircle className="text-green-600" size={32} />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900">Recommendations Found</h3>
                    <p className="text-gray-600">Based on your symptoms, we recommend:</p>
                  </div>
                </div>

                <div className="space-y-4">
                  {results.specializations.map((spec, index) => (
                    <div key={index} className="border-2 border-blue-200 rounded-xl p-4 hover:border-blue-400 transition">
                      <div className="flex items-center justify-between">
                        <div>
                          <h4 className="text-xl font-bold text-gray-900">{spec}</h4>
                          <p className="text-gray-600">Specialist recommended for your symptoms</p>
                        </div>
                        <Link to="/doctors">
                          <button className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition flex items-center gap-2">
                            Book Now
                            <ArrowRight size={20} />
                          </button>
                        </Link>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-6 bg-blue-50 border-l-4 border-blue-600 p-4 rounded">
                  <p className="text-blue-900 font-semibold">💡 Next Steps:</p>
                  <ul className="list-disc list-inside text-blue-800 mt-2 space-y-1">
                    <li>Book an appointment with the recommended specialist</li>
                    <li>Prepare a list of your symptoms and their duration</li>
                    <li>Bring any previous medical records if available</li>
                  </ul>
                </div>
              </>
            ) : (
              <>
                <div className="flex items-center gap-3 mb-6">
                  <div className="bg-orange-100 p-3 rounded-full">
                    <AlertCircle className="text-orange-600" size={32} />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900">General Consultation Recommended</h3>
                    <p className="text-gray-600">{results.message}</p>
                  </div>
                </div>

                <Link to="/doctors">
                  <button className="w-full bg-gradient-to-r from-blue-600 to-cyan-600 text-white py-4 rounded-lg font-bold text-lg hover:shadow-xl transition flex items-center justify-center gap-2">
                    Find General Physicians
                    <ArrowRight size={24} />
                  </button>
                </Link>
              </>
            )}
          </div>
        )}

        {/* Emergency Notice */}
        <div className="mt-8 bg-red-50 border-2 border-red-200 rounded-xl p-6">
          <div className="flex items-start gap-4">
            <AlertCircle className="text-red-600 flex-shrink-0" size={32} />
            <div>
              <h4 className="text-xl font-bold text-red-900 mb-2">Emergency Symptoms?</h4>
              <p className="text-red-800 mb-3">
                If you're experiencing severe chest pain, difficulty breathing, sudden numbness, 
                severe bleeding, or loss of consciousness, call emergency services immediately!
              </p>
              <a href="tel:108">
                <button className="bg-red-600 text-white px-6 py-3 rounded-lg font-bold hover:bg-red-700 transition">
                  📞 Call Emergency: 108
                </button>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default SymptomChecker;
