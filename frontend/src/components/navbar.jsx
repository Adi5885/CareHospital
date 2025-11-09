import { useState } from "react";
import { Menu, X, Heart, User, Search, Calendar, Bed } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const { isLoggedIn, user, logout, isAdmin } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    setShowProfileMenu(false);
    navigate("/");
  };

  return (
    <nav className="bg-gradient-to-r from-white via-blue-50 to-white px-6 py-4 shadow-lg sticky top-0 z-50 border-b-2 border-blue-100">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        {/* Logo & Brand */}
        <div className="flex items-center space-x-3">
          <Link to="/" className="flex items-center space-x-2 group">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
              <Heart className="text-white" size={28} fill="white" />
            </div>
            <span className="text-3xl font-bold bg-gradient-to-r from-blue-600 via-cyan-600 to-blue-600 bg-clip-text text-transparent">
              CareHospital
            </span>
          </Link>
        </div>

        {/* Search Bar - Desktop */}
        <div className="hidden md:flex flex-1 max-w-xl mx-8">
          <div className="relative w-full">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-blue-400" size={20} />
            <input
              type="text"
              placeholder="Search doctors or specialization..."
              className="w-full pl-12 pr-4 py-3 border-2 border-blue-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:border-cyan-400 bg-white shadow-sm"
            />
          </div>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-6">
          <Link to="/" className="text-gray-800 hover:text-blue-600 font-semibold transition-all hover:scale-105">
            Home
          </Link>
          <Link to="/doctors" className="text-gray-800 hover:text-blue-600 font-semibold transition-all hover:scale-105 flex items-center gap-2">
            <Calendar size={20} />
            Doctors
          </Link>
          <Link to="/symptom-checker" className="text-gray-800 hover:text-cyan-600 font-semibold transition-all hover:scale-105 flex items-center gap-2">
            <Search size={20} />
            Symptom Checker
          </Link>
          <Link to="/beds" className="text-gray-800 hover:text-blue-600 font-semibold transition-all hover:scale-105 flex items-center gap-2">
            <Bed size={20} />
            Beds
          </Link>
          
          {isLoggedIn ? (
            <div className="relative">
              <button
                onClick={() => setShowProfileMenu(!showProfileMenu)}
                className="flex items-center space-x-2 bg-gradient-to-r from-blue-600 to-cyan-600 text-white px-6 py-3 rounded-xl hover:shadow-xl transition-all transform hover:scale-105 font-semibold"
              >
                <User size={22} />
                <span>Profile</span>
              </button>
              
              {showProfileMenu && (
                <div className="absolute right-0 mt-2 w-64 bg-white rounded-2xl shadow-2xl py-2 border-2 border-blue-100">
                  <div className="px-4 py-3 border-b-2 border-blue-100 bg-gradient-to-r from-blue-50 to-cyan-50">
                    <p className="font-bold text-gray-900 text-lg">{user?.name}</p>
                    <p className="text-sm text-gray-600">{user?.email}</p>
                    <span className={`inline-block mt-2 px-3 py-1 rounded-full text-xs font-bold shadow-sm ${
                      isAdmin() ? "bg-gradient-to-r from-purple-500 to-pink-500 text-white" : "bg-gradient-to-r from-blue-500 to-cyan-500 text-white"
                    }`}>
                      {isAdmin() ? "👑 Admin" : "👤 User"}
                    </span>
                  </div>
                  
                  {isAdmin() ? (
                    <Link
                      to="/admin/dashboard"
                      className="block px-4 py-2 text-gray-700 hover:bg-blue-50 hover:text-blue-600"
                      onClick={() => setShowProfileMenu(false)}
                    >
                      Admin Dashboard
                    </Link>
                  ) : (
                    <Link
                      to="/my-appointments"
                      className="block px-4 py-2 text-gray-700 hover:bg-blue-50 hover:text-blue-600"
                      onClick={() => setShowProfileMenu(false)}
                    >
                      My Appointments
                    </Link>
                  )}
                  
                  <hr className="my-2" />
                  <button
                    onClick={handleLogout}
                    className="w-full text-left px-4 py-2 text-red-600 hover:bg-red-50"
                  >
                    Logout
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="flex items-center space-x-4">
              <Link to="/login">
                <button className="text-blue-600 font-bold hover:text-cyan-600 transition-all hover:scale-105 text-lg">
                  Log In
                </button>
              </Link>
              <Link to="/signup">
                <button className="bg-gradient-to-r from-blue-600 to-cyan-600 text-white px-8 py-3 rounded-xl hover:shadow-xl transition-all transform hover:scale-105 font-bold">
                  Sign Up
                </button>
              </Link>
            </div>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-gray-700 focus:outline-none"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden mt-4 pb-4 border-t border-gray-200">
          {/* Mobile Search */}
          <div className="relative mt-4 mb-4">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Search doctors..."
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div className="flex flex-col space-y-3">
            <Link to="/" className="text-gray-700 hover:text-blue-600 font-medium py-2">
              Home
            </Link>
            <Link to="/doctors" className="text-gray-700 hover:text-blue-600 font-medium py-2">
              Doctors
            </Link>
            <Link to="/symptom-checker" className="text-gray-700 hover:text-blue-600 font-medium py-2">
              Symptom Checker
            </Link>
            <Link to="/beds" className="text-gray-700 hover:text-blue-600 font-medium py-2">
              Beds
            </Link>

            {isLoggedIn ? (
              <>
                {isAdmin() && (
                  <Link to="/admin/dashboard" className="text-gray-700 hover:text-blue-600 font-medium py-2">
                    Admin Dashboard
                  </Link>
                )}
                <Link to="/my-appointments" className="text-gray-700 hover:text-blue-600 font-medium py-2">
                  My Appointments
                </Link>
                <button
                  onClick={handleLogout}
                  className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition text-left"
                >
                  Logout
                </button>
              </>
            ) : (
              <div className="flex flex-col space-y-2 pt-2">
                <Link to="/login">
                  <button className="w-full text-blue-600 border border-blue-600 px-4 py-2 rounded-lg hover:bg-blue-50 transition">
                    Log In
                  </button>
                </Link>
                <Link to="/signup">
                  <button className="w-full bg-gradient-to-r from-blue-600 to-cyan-600 text-white px-4 py-2 rounded-lg hover:shadow-lg transition">
                    Sign Up
                  </button>
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}

export default Navbar;
