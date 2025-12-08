import React from "react";
import { NavLink } from "react-router-dom";

const Sidebar: React.FC = () => {
  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `block px-2 py-1 rounded ${isActive ? "bg-gray-700 text-white" : "text-gray-200 hover:text-gray-400"}`;

  return (
    <div className="bg-gray-800 text-white w-64 h-full p-5">
      <h2 className="text-2xl font-bold mb-6">Smart Bus Scheduling</h2>
      <ul className="space-y-3">
        <li>
          <NavLink to="/dashboard" className={linkClass}>📊 Dashboard</NavLink>
        </li>
        <li>
          <NavLink to="/buses" className={linkClass}>🚌 Buses</NavLink>
        </li>
        <li>
          <NavLink to="/passengers" className={linkClass}>👥 Passengers</NavLink>
        </li>
        <li>
          <NavLink to="/routes" className={linkClass}>🗺️ Routes</NavLink>
        </li>
        <li>
          <NavLink to="/schedules" className={linkClass}>🕒 Schedules</NavLink>
        </li>
        <li>
          <NavLink to="/reports" className={linkClass}>📑 Reports</NavLink>
        </li>
        <li>
          <NavLink to="/admin/data-input" className={linkClass}>📝 Data Input</NavLink>
        </li>
        <li>
          <NavLink to="/users" className={linkClass}>👤 Users</NavLink>
        </li>
        <li>
          <NavLink to="/settings" className={linkClass}>⚙️ Settings</NavLink>
        </li>
      </ul>
    </div>
  );
};

export default Sidebar;