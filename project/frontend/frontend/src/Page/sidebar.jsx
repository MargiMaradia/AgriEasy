import React from "react";
import { Link } from "react-router-dom";
import { Upload, History, BarChart2, Calendar, Cloud, BookOpen, FileText, HelpCircle, Bell, Settings, LogOut, Home } from "lucide-react";

const Sidebar = () => {
  return (
    <div className="w-72 bg-gradient-to-b from-green-900 to-green-800 text-white p-6 flex flex-col justify-between">
      <div>
        <div className="flex items-center gap-3 mb-8">
          <div className="bg-yellow-400 rounded-full p-2">
            <span className="text-2xl">🌾</span>
          </div>
          <h2 className="text-3xl font-bold text-yellow-400">AgriEasy</h2>
        </div>

        {/* Navigation Links */}
        <ul className="space-y-2">
          <li>
            <Link to="/" className="flex items-center gap-3 p-2 rounded-md hover:bg-green-700 transition">
              <Home size={20} /> <span>Dashboard</span>
            </Link>
          </li>
          <li>
            <Link to="/predict" className="flex items-center gap-3 p-2 rounded-md hover:bg-green-700 transition">
              <Upload size={20} /> <span>Crop Analysis</span>
            </Link>
          </li>
          <li>
            <Link to="/previous-scans" className="flex items-center gap-3 p-2 rounded-md hover:bg-green-700 transition">
              <History size={20} /> <span>Previous Scans</span>
            </Link>
          </li>

          <li>
            <Link to="/planting-calendar" className="flex items-center gap-3 p-2 rounded-md hover:bg-green-700 transition">
              <Calendar size={20} /> <span>Planting Calendar</span>
            </Link>
          </li>
          <li>
            <Link to="/weather" className="flex items-center gap-3 p-2 rounded-md hover:bg-green-700 transition">
              <Cloud size={20} /> <span>Weather Forecast</span>
            </Link>
          </li>
        </ul>
      </div>

      {/* Bottom Section */}
      <div className="border-t border-green-700 pt-4 mt-4">
        <ul className="space-y-1">
          <li>
            <Link to="/settings" className="flex items-center gap-3 p-2 rounded-md hover:bg-green-700 transition">
              <Settings size={20} /> <span>Settings</span>
            </Link>
          </li>
          <li>
            <Link to="/logout" className="flex items-center gap-3 p-2 rounded-md hover:bg-green-700 text-red-300 transition">
              <LogOut size={20} /> <span>Logout</span>
            </Link>
          </li>
        </ul>
      </div>
      <p className="text-sm text-green-300 text-center">© 2025 AgriEasy AI</p>
    </div>
  );
};

export default Sidebar;
