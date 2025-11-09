import { useEffect, useState } from "react";
import axios from "axios";
import { Bed, CheckCircle, XCircle } from "lucide-react";

function Beds() {
  const [bedsData, setBedsData] = useState({ beds: [], total: 0, available: 0, occupied: 0 });
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("All");

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/beds")
      .then((res) => {
        setBedsData(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.log(err);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-blue-600"></div>
      </div>
    );
  }

  const filteredBeds = filter === "All" 
    ? bedsData.beds 
    : bedsData.beds.filter(bed => bed.ward === filter);

  const wards = ["All", "General", "ICU", "Semi-Private", "Private"];

  return (
    <div className="bg-gradient-to-br from-blue-50 to-cyan-50 min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header Section */}
        <div className="mb-8 text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Bed Availability
          </h1>
          <p className="text-gray-600 text-lg">
            Real-time bed status across all wards
          </p>
        </div>

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-md p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm mb-1">Total Beds</p>
                <p className="text-3xl font-bold text-gray-900">{bedsData.total}</p>
              </div>
              <div className="bg-blue-100 p-4 rounded-full">
                <Bed size={32} className="text-blue-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-md p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm mb-1">Available Beds</p>
                <p className="text-3xl font-bold text-green-600">{bedsData.available}</p>
              </div>
              <div className="bg-green-100 p-4 rounded-full">
                <CheckCircle size={32} className="text-green-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-md p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm mb-1">Occupied Beds</p>
                <p className="text-3xl font-bold text-red-600">{bedsData.occupied}</p>
              </div>
              <div className="bg-red-100 p-4 rounded-full">
                <XCircle size={32} className="text-red-600" />
              </div>
            </div>
          </div>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap gap-3 mb-6">
          {wards.map((ward) => (
            <button
              key={ward}
              onClick={() => setFilter(ward)}
              className={`px-6 py-2 rounded-lg font-medium transition-all ${
                filter === ward
                  ? "bg-gradient-to-r from-blue-600 to-cyan-600 text-white shadow-lg"
                  : "bg-white text-gray-700 hover:bg-gray-100"
              }`}
            >
              {ward}
            </button>
          ))}
        </div>

        {/* Beds Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
          {filteredBeds.map((bed) => (
            <div
              key={bed._id}
              className={`rounded-xl shadow-md p-4 transition-all duration-300 hover:shadow-xl ${
                bed.isOccupied
                  ? "bg-red-50 border-2 border-red-200"
                  : "bg-green-50 border-2 border-green-200"
              }`}
            >
              <div className="flex flex-col items-center">
                <Bed
                  size={40}
                  className={bed.isOccupied ? "text-red-600" : "text-green-600"}
                />
                <p className="font-bold text-gray-900 mt-2">{bed.bedNumber}</p>
                <p className="text-sm text-gray-600">{bed.ward}</p>
                <div className={`mt-2 px-3 py-1 rounded-full text-xs font-bold ${
                  bed.isOccupied
                    ? "bg-red-500 text-white"
                    : "bg-green-500 text-white"
                }`}>
                  {bed.isOccupied ? "Occupied" : "Available"}
                </div>
                {bed.isOccupied && bed.patientName && (
                  <p className="text-xs text-gray-600 mt-2 text-center">
                    {bed.patientName}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {filteredBeds.length === 0 && (
          <div className="text-center py-16">
            <p className="text-gray-500 text-lg">No beds found in this category</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default Beds;
