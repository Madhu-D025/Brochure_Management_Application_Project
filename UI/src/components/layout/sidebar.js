import React from "react";
import { Link, useLocation } from "react-router-dom";
import { RiDashboardFill } from "react-icons/ri";
import { MdFolderCopy } from "react-icons/md";
import { FaUmbrellaBeach } from "react-icons/fa6";
import { TbMailOpenedFilled } from "react-icons/tb";
import { FaUsers } from "react-icons/fa6";
import { RiUserSettingsFill } from "react-icons/ri";
import { GiDatabase } from "react-icons/gi";
import { SiHomeassistantcommunitystore } from "react-icons/si";
import { RiUser2Fill } from "react-icons/ri";
import { BiHome, BiFolder, BiMap, BiEnvelope, BiGroup, BiUser, BiData, BiUserCircle } from 'react-icons/bi';

const Sidebar = ({ isSidebarOpen, toggleSidebar }) => {
  const location = useLocation(); // Hook to get the current route

  const menuItems = [
    { icon: <RiDashboardFill  />, label: "Dashboard", path: "/dashboard" },
    { icon: <MdFolderCopy />, label: "Libraries", path: "/libraries" },
    { icon: <FaUmbrellaBeach />, label: "Trip Management", path: "/trip-management" },
    { icon: <TbMailOpenedFilled />, label: "Inquiries", path: "/inquiries" },
    { icon: <FaUsers />, label: "Team Management", path: "/team-management" }, // changed to BiGroup
    { icon: <RiUserSettingsFill />, label: "User Management", path: "/customer-management" },
    { icon: <GiDatabase />, label: "Data Management", path: "/data-management" },
    { icon: <SiHomeassistantcommunitystore />, label: "Community", path: "/community" }, // changed to BiGroup
    { icon: <RiUser2Fill />, label: "Profile", path: "/profile" },
];
  // Function to handle menu item click and close sidebar on mobile
  const handleMenuItemClick = () => {
    if (window.innerWidth < 768) { // Tailwind's md breakpoint is 768px
      if (typeof toggleSidebar === "function") {
        toggleSidebar();
      } else {
        console.error("toggleSidebar is not a function");
      }
    }
  };

  // Function to handle close button click
  const handleCloseSidebar = () => {
    if (typeof toggleSidebar === "function") {
      toggleSidebar();
    } else {
      console.error("toggleSidebar is not a function");
    }
  };

  return (
    <aside
      className={`bg-white w-[210px] h-full shadow-md fixed md:static top-0 left-0 z-40 transform ${
        isSidebarOpen ? "translate-x-0" : "-translate-x-full"
      } md:translate-x-0 transition-transform duration-300 ease-in-out`}
    >
     <div className="px-4 md:px-0 md:py-4">

        {/* Close Icon for Mobile View */}
        <div className="flex justify-end md:hidden mt-3">
          <button
            onClick={handleCloseSidebar}
            className="text-red-600 focus:outline-none bg-gray-100 px-2 mb-4 md:mb-0"
          >
            <i className="fas fa-times text-xl"></i>
          </button>
        </div>
        <nav className="mt-3">
          <ul className="">
            {menuItems.map((item, index) => (
              <li key={index}>
                <Link
                  to={item.path}
                  onClick={handleMenuItemClick} // Close sidebar on click (mobile only)
                  className={`flex items-center mb-2 md:mb-0 space-x-3 py-2 md:py-[14px] px-2 md:px-6  ${
                    location.pathname === item.path
                      ? "bg-[#F0F6FA] text-blue-600 border md:border-0 md:border-r-4 border-[#2196F3] rounded-sm md:rounded-none"
                      : "text-gray-600 hover:bg-[#F0F6FA]"
                  }`}
                >
                 <div className=" text-[#2196F3] text-[18px]">{item.icon}</div>
                  <span className="font-medium text-[14px] font-satoshi text-[#111111]" >{item.label}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </aside>
  );
};

export default Sidebar;