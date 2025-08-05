import React, { useEffect, useState } from "react";
import { IoHome } from "react-icons/io5";
import { FaSearch } from "react-icons/fa";
import { MdOutlineDashboardCustomize, MdOutlineExplore } from "react-icons/md";
import { BsPostageHeartFill } from "react-icons/bs";
import { IoIosNotifications } from "react-icons/io";
import { IoCreateSharp } from "react-icons/io5";
import { MdDashboardCustomize } from "react-icons/md";
import { CgProfile } from "react-icons/cg";
import { GiHamburgerMenu } from "react-icons/gi";
import { CiLogin, CiLogout } from "react-icons/ci";
import { Outlet, useNavigate } from "react-router";

export default function Home() {
  return (
    <div className="flex bg-black min-h-screen">
      <Sidebar />
      <main className="flex-1 p-4 text-white ml-64">
        <Outlet />
      </main>
    </div>
  );
}

function Sidebar() {
  const handleLogOut = () => {
    localStorage.clear();
    navigate("/login");
  };

  const handleLogin = () => {
    navigate("/login");
  };

  const [adminRoute, setAdminRoute] = useState(false);

  useEffect(() => {
    const roles = localStorage.getItem("roles");
    if (roles && roles.includes("ROLE_ADMIN")) {
      setAdminRoute(true);
    } else {
      setAdminRoute(false);
    }
  }, []);

  const hasToken =
    localStorage.getItem("accessToken") &&
    localStorage.getItem("refreshToken") &&
    localStorage.getItem("roles");

  const navigate = useNavigate();

  const menuItems = [
    { icon: <IoHome />, label: "Home", path: "/" },
    { icon: <FaSearch />, label: "Search", path: "/search" },
    { icon: <BsPostageHeartFill />, label: "Posts", path: "/posts" },
  
    { icon: <IoCreateSharp />, label: "Create", path: "/create" },
    { icon: <MdDashboardCustomize />, label: "Dashboard", path: "/dashboard" },
    { icon: <CgProfile />, label: "Profile", path: "/profile" },
    { icon: <GiHamburgerMenu />, label: "More", path: "/more" },
  ];

  return (
    <div className="w-64 bg-black border-r border-gray-800 p-4 h-screen fixed flex flex-col justify-between">
      <div>
        <p className="text-white text-2xl italic font-bold mt-4 mx-3 mb-8">
          Vibely
        </p>
        <div className="flex flex-col gap-2">
          {menuItems.map((item, index) => (
            <div
              onClick={() => navigate(item.path)}
              key={index}
              className="flex items-center gap-4 p-2 rounded-lg cursor-pointer hover:bg-[#1a1a1a] transition"
            >
              <span className="text-white text-2xl">{item.icon}</span>
              <span className="text-white text-lg">{item.label}</span>
            </div>
          ))}
          {adminRoute && (
            <div
              onClick={() => navigate("/admin")}
              className="flex items-center gap-4 p-2 rounded-lg cursor-pointer hover:bg-[#1a1a1a] transition"
            >
              <MdOutlineDashboardCustomize className="text-white text-2xl" />
              <span className="text-white text-lg">Admin</span>
            </div>
          )}
        </div>
      </div>

      {hasToken ? (
        <div className="flex items-center gap-4 p-2 rounded-lg cursor-pointer hover:bg-[#1a1a1a] transition mb-4">
          <CiLogout className="text-white text-2xl" />
          <p onClick={handleLogOut} className="text-white text-lg">
            Log out
          </p>
        </div>
      ) : (
        <div
          onClick={handleLogin}
          className="flex items-center gap-4 p-2 rounded-lg cursor-pointer hover:bg-[#1a1a1a] transition mb-4"
        >
          <CiLogin className="text-white text-2xl" />
          <p className="text-white text-lg">Log in</p>
        </div>
      )}
    </div>
  );
}
