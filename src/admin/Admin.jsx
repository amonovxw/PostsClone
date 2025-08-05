import React, { useEffect, useState } from "react";
import Logo from "../images/logo.png";
import {
  FaUsers,
  FaNewspaper,
  FaChartBar,
  FaCog,
  FaUser,
} from "react-icons/fa";
import { Outlet, useLocation, useNavigate } from "react-router";

export default function Admin() {
  return (
    <div className="flex h-screen bg-[#121212] text-gray-200">
      <div className="w-[18%] border-r border-gray-700 p-3 flex flex-col">
        <AdminUI />
      </div>
      <div>
        <Outlet />
      </div>
    </div>
  );
}

function AdminUI() { 

  const navigate = useNavigate();

  return (
    <div className="flex flex-col h-full">
      <div
        onClick={() => navigate("/")}
        className="flex cursor-pointer items-center gap-2 mb-4"
      >
        <img src={Logo} alt="Logo" className="w-12 h-12 rounded" />
        <p className="text-2xl font-semibold text-pink-500">Vibely</p>
      </div>
      <hr className="border-gray-700 mb-4" />
      <div className="flex flex-col gap-3">
        <SidebarButton icon={<FaUsers />} label="Users" to={"/admin/users"} />
        <SidebarButton icon={<FaNewspaper />} label="News" to={"/admin/news"} />
        <SidebarButton
          icon={<FaChartBar />}
          label="Diagram"
          to={"/admin/diagram"}
        />
        <SidebarButton
          icon={<FaCog />}
          label="Settings"
          to={"/admin/settings"}
        />
        <SidebarButton
          icon={<FaUser />}
          label="Profile"
          to={"/admin/profile"}
        />
      </div>
    </div>
  );
}

function SidebarButton({ icon, label, to }) {
  const navigate = useNavigate();
  const location = useLocation();

  const isActive = location.pathname === to;

  return (
    <button
      onClick={() => navigate(to)}
      className={`flex items-center gap-2 w-full cursor-pointer px-3 py-2 rounded-lg transition-colors
        ${isActive ? "bg-pink-500 text-black" : "bg-[#121212] hover:bg-pink-500 hover:text-black"}
      `}
    >
      <span className="text-xl">{icon}</span>
      <span className="text-base font-medium">{label}</span>
    </button>
  );
}
