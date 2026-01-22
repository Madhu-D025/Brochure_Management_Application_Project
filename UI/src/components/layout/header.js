import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import appicon from "../../assets/images/login/TLogo.svg";
import { RiMessengerLine } from "react-icons/ri";
import { HiOutlineBell } from "react-icons/hi2";
import { IoLogOutOutline } from "react-icons/io5";
import { HiOutlineUser } from "react-icons/hi2";

const Header = ({ toggleSidebar }) => {
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const navigate = useNavigate();

  const userInfo = useSelector((state) => state.personalInformation);

  // Fallback to localStorage if Redux data is not available
  const displayName = userInfo?.displayName || localStorage.getItem("display_name") || 'User';
  const emailAddress = userInfo?.emailAddress || localStorage.getItem("user_email") || 'user@example.com';
  const initial = displayName.charAt(0).toUpperCase();

  const handleLogout = () => {
    // Clear stored authentication tokens or user data
    localStorage.removeItem("user_id");
    localStorage.removeItem("user_email");
    localStorage.removeItem("display_name");
    localStorage.removeItem("isDomsUserAuthenticated");
    localStorage.clear();
    // Navigate to login page
    navigate("/");
  };

  const toggleProfileDropdown = () => {
    setIsProfileOpen(!isProfileOpen);
  };

  // Close dropdown when clicking outside
  React.useEffect(() => {
    const handleClickOutside = (event) => {
      if (isProfileOpen && !event.target.closest(".profile-dropdown")) {
        setIsProfileOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isProfileOpen]);

  return (
    <header className="bg-white shadow-sm px-4 py-4 md:px-6 md:py-5 border-b flex justify-between items-center">
      {/* Left Side: Menu Button, Logo, and Title */}
      <div className="flex items-center gap-3 md:gap-4">
        {/* Menu Icon for Mobile */}
        <button
          onClick={toggleSidebar}
          className="md:hidden text-gray-700 hover:text-deep-purple focus:outline-none transition-colors"
          aria-label="Toggle Sidebar"
        >
          <i className="fas fa-bars text-xl"></i>
        </button>

        {/* Logo and App Info */}
        <div className="flex items-center gap-3 md:gap-4 lg:gap-6">
          <div className="flex items-center justify-center w-12 h-12 md:w-14 md:h-14 lg:w-15 lg:h-15 rounded-full bg-gradient-to-br from-gray-200 to-gray-300 shadow-sm md:border-2 md:border-[#B0D1EC] md:mb-0.5">
            <img
              src={require("../../assets/images/login/shortLogo.png") || "/placeholder.svg"}
              alt="app icon"
              className="w-7 h-7 md:w-10 md:h-10 lg:w-9 lg:h-9 object-contain"
            />
          </div>

          {/* Vertical Divider Line */}
          <div className="h-10 md:h-12 lg:h-14 w-0.5 bg-gray-400"></div>

          <div className="flex flex-col">
            <h1 className="text-base md:text-lg lg:text-xl font-semibold mb-3 md:mb-1.5" style={{ color: '#174A73' }}>
              BROCHURE MANAGER
            </h1>
            <p className="text-xs md:text-sm hidden sm:block" style={{ color: '#787888' }}>
              Share and track with ease
            </p>
          </div>
        </div>

      </div>

      {/* Right Side: Notifications and Profile */}
      <div className="flex items-center gap-3 md:gap-4">
        {/* Profile Section with Dropdown */}
        <div className="relative profile-dropdown">
          <div
            className="flex items-center gap-1 md:gap-3 cursor-pointer group"
            onClick={toggleProfileDropdown}
          >
            <div className="relative">
              <div className="w-9 h-9 md:w-11 md:h-11 rounded-[16px] bg-white flex items-center justify-center border-2 border-[#174A73] text-[#174A73]">
                <HiOutlineUser className="w-6 h-6 md:w-7 md:h-7" />
              </div>
              {/* <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></span> */}
            </div>
          </div>

          {/* <div className="relative">
              <div className="w-9 h-9 md:w-11 md:h-11 rounded-full bg-blue-500 flex items-center justify-center text-white font-semibold text-sm md:text-base border-2 border-gray-200 group-hover:border-blue-500 transition-all">
                {initial}
              </div>
              <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></span>
            </div> */}

          {/* Dropdown Menu */}
          {isProfileOpen && (
            <div className="absolute right-0 mt-2 w-64 bg-white rounded-lg shadow-lg border border-gray-200 py-2 z-50 animate-fadeIn">
              {/* User Info Section */}
              <div className="px-4 py-3 border-b border-gray-100">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-blue-500 flex items-center justify-center text-white font-semibold">
                    {initial}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-gray-900 truncate">
                      {displayName}
                    </p>
                    <p className="text-xs text-gray-500 truncate">
                      {emailAddress}
                    </p>
                  </div>
                </div>
              </div>

              {/* Logout Button */}
              <div className="px-2 py-2">
                <button
                  onClick={handleLogout}
                  className="w-full flex items-center gap-3 px-3 py-2 text-sm text-red-600 hover:bg-red-50 rounded-md transition-colors group"
                >
                  <IoLogOutOutline className="text-lg group-hover:scale-110 transition-transform" />
                  <span className="font-medium">Log out</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* CSS Animation */}
      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .animate-fadeIn {
          animation: fadeIn 0.2s ease-out;
        }
      `}</style>
    </header>
  );
};

export default Header;