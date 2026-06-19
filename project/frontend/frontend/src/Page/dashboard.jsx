import React, { useState } from "react";
import {
  Home,
  Upload,
  BarChart2,
  Calendar,
  Cloud,
  BookOpen,
  Settings,
  User,
  LogOut,
  Bell,
  Thermometer,
  Droplets,
  Wind,
  Sun,
  TrendingUp,
  AlertTriangle,
  Check,
  ArrowUpRight,
  Sprout,
  Map,
  Menu,
  X
} from "lucide-react";

const Dashboard = () => {
  // State for mobile menu toggle
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Mock farmer data
  const farmerData = {
    name: "John Farmer",
    farmName: "Green Valley Farm",
    location: "Midwest Region",
    accountType: "Premium",
    memberSince: "2023",
    totalLand: "185 acres",
    totalCrops: 4
  };
  
  // Mock crop data
  const cropData = [
    { id: 1, name: "Wheat", area: "65 acres", health: "Good", nextAction: "Harvest in 2 weeks", status: "healthy" },
    { id: 2, name: "Corn", area: "45 acres", health: "Needs attention", nextAction: "Check for pests", status: "warning" },
    { id: 3, name: "Soybeans", area: "50 acres", health: "Good", nextAction: "Fertilize next week", status: "healthy" },
    { id: 4, name: "Alfalfa", area: "25 acres", health: "Poor", nextAction: "Disease treatment required", status: "danger" }
  ];
  
  // Mock weather data
  const weatherData = {
    current: { temp: "72°F", condition: "Partly Cloudy", humidity: "65%", wind: "8 mph NW" },
    forecast: [
      { day: "Today", high: "74°F", low: "58°F", condition: "Partly Cloudy" },
      { day: "Tomorrow", high: "78°F", low: "62°F", condition: "Sunny" },
      { day: "Wed", high: "80°F", low: "63°F", condition: "Sunny" },
      { day: "Thu", high: "75°F", low: "60°F", condition: "Chance of Rain" }
    ]
  };
  
  // Mock alerts
  const alerts = [
    { id: 1, type: "warning", message: "Possible corn pest infestation detected", time: "2 hours ago" },
    { id: 2, type: "info", message: "Wheat harvest optimal conditions approaching", time: "1 day ago" },
    { id: 3, type: "danger", message: "Alfalfa disease detected - immediate action required", time: "5 hours ago" }
  ];
  
  // Mock soil data
  const soilData = [
    { field: "North Field", moisture: "Optimal", ph: "6.5", nutrients: "Good" },
    { field: "South Field", moisture: "Low", ph: "5.8", nutrients: "Needs nitrogen" },
    { field: "East Field", moisture: "Optimal", ph: "6.2", nutrients: "Good" },
    { field: "West Field", moisture: "High", ph: "7.1", nutrients: "Good" }
  ];
  
  // Mock yield forecast
  const yieldForecast = {
    wheat: { current: "52 bu/acre", vsLastYear: "+8%", trend: "up" },
    corn: { current: "165 bu/acre", vsLastYear: "-3%", trend: "down" },
    soybeans: { current: "48 bu/acre", vsLastYear: "+5%", trend: "up" },
    alfalfa: { current: "4.5 tons/acre", vsLastYear: "-2%", trend: "down" }
  };
  
  // Mock recent activity
  const recentActivity = [
    { id: 1, action: "Disease scan completed", crop: "Alfalfa", date: "Today, 10:45 AM" },
    { id: 2, action: "Fertilizer applied", crop: "Soybeans", date: "Yesterday, 3:30 PM" },
    { id: 3, action: "Irrigation scheduled", crop: "Corn", date: "Mar 28, 2025" }
  ];

  return (
    <div className="flex flex-col h-screen bg-green-50">
      {/* Navigation Bar */}
      <header className="bg-gradient-to-r from-green-900 to-green-800 text-white shadow-lg">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center py-3">
    

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-6">
              <a href="#" className="flex items-center gap-2 px-3 py-2 rounded-md hover:bg-green-700 text-white font-medium">
                <Home size={18} /> Dashboard
              </a>
              <a href="#" className="flex items-center gap-2 px-3 py-2 rounded-md hover:bg-green-700 text-white font-medium">
                <Upload size={18} /> Crop Analysis
              </a>
              <a href="#" className="flex items-center gap-2 px-3 py-2 rounded-md hover:bg-green-700 text-white font-medium">
                <BarChart2 size={18} /> Yield Analytics
              </a>
              <a href="#" className="flex items-center gap-2 px-3 py-2 rounded-md hover:bg-green-700 text-white font-medium">
                <Calendar size={18} /> Planting Calendar
              </a>
              <a href="#" className="flex items-center gap-2 px-3 py-2 rounded-md hover:bg-green-700 text-white font-medium">
                <Cloud size={18} /> Weather
              </a>
              <a href="#" className="flex items-center gap-2 px-3 py-2 rounded-md hover:bg-green-700 text-white font-medium">
                <Map size={18} /> Fields
              </a>
            </nav>

            {/* User Profile and Actions */}
            <div className="hidden md:flex items-center gap-4">
              <button className="relative p-2 rounded-full text-green-200 hover:bg-green-700 hover:text-white">
                <Bell size={20} />
                <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full"></span>
              </button>
              
              <div className="flex items-center gap-2 px-3 py-1 rounded-lg bg-green-800 border-l-2 border-yellow-400">
                <User size={18} className="text-yellow-300" />
                <div>
                  <p className="text-sm font-medium text-yellow-300">{farmerData.name}</p>
                  <p className="text-xs text-green-200">{farmerData.accountType}</p>
                </div>
              </div>
            </div>

            {/* Mobile menu button */}
            <button 
              className="md:hidden p-2 rounded-md bg-green-800 text-white"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-green-700 pb-3 px-4">
            <div className="flex items-center gap-3 p-3 bg-green-800 rounded-md mb-3">
              <User size={18} className="text-yellow-300" />
              <div>
                <p className="text-sm font-medium text-yellow-300">{farmerData.name}</p>
                <p className="text-xs text-green-200">{farmerData.accountType}</p>
              </div>
            </div>
            
            <div className="space-y-1">
              <p className="text-xs uppercase text-green-300 font-semibold ml-2 mt-2">Main</p>
              <a href="#" className="block px-3 py-2 rounded-md bg-green-700 text-white font-medium">
                <div className="flex items-center gap-2">
                  <Home size={18} /> Dashboard
                </div>
              </a>
              <a href="#" className="block px-3 py-2 rounded-md hover:bg-green-700 text-white font-medium">
                <div className="flex items-center gap-2">
                  <Upload size={18} /> Crop Analysis
                </div>
              </a>
              <a href="#" className="block px-3 py-2 rounded-md hover:bg-green-700 text-white font-medium">
                <div className="flex items-center gap-2">
                  <BarChart2 size={18} /> Yield Analytics
                </div>
              </a>
              <a href="#" className="block px-3 py-2 rounded-md hover:bg-green-700 text-white font-medium">
                <div className="flex items-center gap-2">
                  <Calendar size={18} /> Planting Calendar
                </div>
              </a>
              <a href="#" className="block px-3 py-2 rounded-md hover:bg-green-700 text-white font-medium">
                <div className="flex items-center gap-2">
                  <Cloud size={18} /> Weather Forecast
                </div>
              </a>
              <a href="#" className="block px-3 py-2 rounded-md hover:bg-green-700 text-white font-medium">
                <div className="flex items-center gap-2">
                  <Map size={18} /> Field Mapping
                </div>
              </a>
              
              <p className="text-xs uppercase text-green-300 font-semibold ml-2 mt-2">Resources</p>
              <a href="#" className="block px-3 py-2 rounded-md hover:bg-green-700 text-white font-medium">
                <div className="flex items-center gap-2">
                  <BookOpen size={18} /> Crop Library
                </div>
              </a>
              <a href="#" className="block px-3 py-2 rounded-md hover:bg-green-700 text-white font-medium">
                <div className="flex items-center gap-2">
                  <Sprout size={18} /> Treatment Guides
                </div>
              </a>
              
              <div className="border-t border-green-700 mt-3 pt-3">
                <a href="#" className="block px-3 py-2 rounded-md hover:bg-green-700 text-white font-medium">
                  <div className="flex items-center gap-2">
                    <Bell size={18} /> Notifications
                  </div>
                </a>
                <a href="#" className="block px-3 py-2 rounded-md hover:bg-green-700 text-white font-medium">
                  <div className="flex items-center gap-2">
                    <Settings size={18} /> Settings
                  </div>
                </a>
                <a href="#" className="block px-3 py-2 rounded-md hover:bg-green-700 text-red-300 font-medium">
                  <div className="flex items-center gap-2">
                    <LogOut size={18} /> Logout
                  </div>
                </a>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Main Dashboard Content */}
      <div className="flex-1 p-6 overflow-auto">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-3xl font-bold text-green-800">👨‍🌾 Welcome to {farmerData.farmName}</h1>
          <div className="bg-green-100 px-4 py-2 rounded-lg text-green-800 flex items-center gap-2">
            <Cloud size={18} />
            <span>{weatherData.current.temp}, {weatherData.current.condition}</span>
          </div>
        </div>
        
        {/* Farm Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div className="bg-white rounded-lg shadow p-4 border-l-4 border-green-500">
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-lg font-semibold text-gray-700">Farm Profile</h3>
                <p className="text-sm text-gray-500">{farmerData.location}</p>
              </div>
              <div className="bg-green-100 p-2 rounded-full">
                <User size={20} className="text-green-600" />
              </div>
            </div>
            <div className="mt-4 space-y-2">
              <div className="flex justify-between">
                <span className="text-gray-600">Total Land:</span>
                <span className="font-medium">{farmerData.totalLand}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Crops:</span>
                <span className="font-medium">{farmerData.totalCrops} varieties</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Member Since:</span>
                <span className="font-medium">{farmerData.memberSince}</span>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-lg shadow p-4 border-l-4 border-blue-500">
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-lg font-semibold text-gray-700">Weather Forecast</h3>
                <p className="text-sm text-gray-500">4-Day Outlook</p>
              </div>
              <div className="bg-blue-100 p-2 rounded-full">
                <Cloud size={20} className="text-blue-600" />
              </div>
            </div>
            <div className="mt-4">
              <div className="flex justify-between mb-2">
                <div className="flex items-center gap-2">
                  <Thermometer size={16} className="text-red-500" />
                  <span className="text-gray-600">Temperature:</span>
                </div>
                <span className="font-medium">{weatherData.current.temp}</span>
              </div>
              <div className="flex justify-between mb-2">
                <div className="flex items-center gap-2">
                  <Droplets size={16} className="text-blue-500" />
                  <span className="text-gray-600">Humidity:</span>
                </div>
                <span className="font-medium">{weatherData.current.humidity}</span>
              </div>
              <div className="flex justify-between">
                <div className="flex items-center gap-2">
                  <Wind size={16} className="text-gray-500" />
                  <span className="text-gray-600">Wind:</span>
                </div>
                <span className="font-medium">{weatherData.current.wind}</span>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-lg shadow p-4 border-l-4 border-yellow-500">
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-lg font-semibold text-gray-700">Alert Center</h3>
                <p className="text-sm text-gray-500">{alerts.length} active alerts</p>
              </div>
              <div className="bg-yellow-100 p-2 rounded-full">
                <Bell size={20} className="text-yellow-600" />
              </div>
            </div>
            <div className="mt-4 space-y-2">
              {alerts.slice(0, 2).map(alert => (
                <div key={alert.id} className={`flex items-start gap-2 p-2 rounded ${
                  alert.type === 'danger' ? 'bg-red-50' : 
                  alert.type === 'warning' ? 'bg-yellow-50' : 'bg-blue-50'
                }`}>
                  <div className={`mt-0.5 ${
                    alert.type === 'danger' ? 'text-red-500' : 
                    alert.type === 'warning' ? 'text-yellow-500' : 'text-blue-500'
                  }`}>
                    <AlertTriangle size={14} />
                  </div>
                  <div className="text-sm">
                    <p className="text-gray-800">{alert.message}</p>
                    <p className="text-xs text-gray-500">{alert.time}</p>
                  </div>
                </div>
              ))}
              {alerts.length > 2 && (
                <p className="text-xs text-center text-blue-600 cursor-pointer hover:underline">
                  View all alerts
                </p>
              )}
            </div>
          </div>
        </div>
        
        {/* Crop Status */}
        <div className="bg-white rounded-lg shadow mb-6">
          <div className="border-b p-4">
            <h2 className="text-xl font-semibold text-gray-800">Crop Status Overview</h2>
          </div>
          <div className="p-4">
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead>
                  <tr>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Crop</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Area</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Health Status</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Next Action</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {cropData.map(crop => (
                    <tr key={crop.id}>
                      <td className="px-4 py-3 whitespace-nowrap">
                        <div className="font-medium text-gray-800">{crop.name}</div>
                      </td>
                      <td className="px-4 py-3 whitespace-nowrap text-gray-600">
                        {crop.area}
                      </td>
                      <td className="px-4 py-3 whitespace-nowrap">
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                          crop.status === 'healthy' ? 'bg-green-100 text-green-800' : 
                          crop.status === 'warning' ? 'bg-yellow-100 text-yellow-800' : 
                          'bg-red-100 text-red-800'
                        }`}>
                          {crop.status === 'healthy' ? <Check size={12} className="mr-1" /> : 
                           crop.status === 'warning' ? <AlertTriangle size={12} className="mr-1" /> : 
                           <AlertTriangle size={12} className="mr-1" />}
                          {crop.health}
                        </span>
                      </td>
                      <td className="px-4 py-3 whitespace-nowrap text-gray-600">
                        {crop.nextAction}
                      </td>
                      <td className="px-4 py-3 whitespace-nowrap">
                        <button className="text-blue-600 hover:text-blue-800 text-sm font-medium">
                          View Details
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
        
        {/* Two Column Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          {/* Soil Monitoring */}
          <div className="bg-white rounded-lg shadow">
            <div className="border-b p-4 flex justify-between items-center">
              <h2 className="text-xl font-semibold text-gray-800">Soil Monitoring</h2>
              <button className="text-sm text-blue-600 hover:text-blue-800">View All</button>
            </div>
            <div className="p-4">
              <table className="min-w-full divide-y divide-gray-200">
                <thead>
                  <tr>
                    <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase">Field</th>
                    <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase">Moisture</th>
                    <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase">pH</th>
                    <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase">Nutrients</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {soilData.map((soil, index) => (
                    <tr key={index}>
                      <td className="px-3 py-2 whitespace-nowrap text-sm text-gray-800">{soil.field}</td>
                      <td className="px-3 py-2 whitespace-nowrap text-sm">
                        <span className={`inline-flex px-2 py-0.5 rounded-full text-xs font-medium ${
                          soil.moisture === 'Optimal' ? 'bg-green-100 text-green-800' : 
                          soil.moisture === 'Low' ? 'bg-yellow-100 text-yellow-800' : 
                          'bg-blue-100 text-blue-800'
                        }`}>
                          {soil.moisture}
                        </span>
                      </td>
                      <td className="px-3 py-2 whitespace-nowrap text-sm text-gray-600">{soil.ph}</td>
                      <td className="px-3 py-2 whitespace-nowrap text-sm text-gray-600">{soil.nutrients}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          
          {/* Yield Forecast */}
          <div className="bg-white rounded-lg shadow">
            <div className="border-b p-4">
              <h2 className="text-xl font-semibold text-gray-800">Yield Forecast</h2>
            </div>
            <div className="p-4">
              <div className="space-y-4">
                {Object.entries(yieldForecast).map(([crop, data]) => (
                  <div key={crop} className="flex items-center justify-between p-2 border-b">
                    <div>
                      <h3 className="font-medium text-gray-800 capitalize">{crop}</h3>
                      <p className="text-sm text-gray-500">Forecast: {data.current}</p>
                    </div>
                    <div className="flex items-center">
                      <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${
                        data.trend === 'up' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                      }`}>
                        {data.vsLastYear}
                        {data.trend === 'up' ? 
                          <ArrowUpRight size={12} className="ml-1" /> : 
                          <ArrowUpRight size={12} className="ml-1 transform rotate-90" />}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
        
        {/* Weather Forecast & Recent Activity */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Weather Forecast */}
          <div className="bg-white rounded-lg shadow">
            <div className="border-b p-4">
              <h2 className="text-xl font-semibold text-gray-800">Extended Weather Forecast</h2>
            </div>
            <div className="p-4">
              <div className="grid grid-cols-4 gap-2">
                {weatherData.forecast.map((day, index) => (
                  <div key={index} className="text-center p-2 border rounded-lg">
                    <p className="font-medium text-gray-800">{day.day}</p>
                    <div className="my-2">
                      {day.condition.includes('Sunny') ? 
                        <Sun size={24} className="mx-auto text-yellow-500" /> : 
                        day.condition.includes('Cloudy') ? 
                        <Cloud size={24} className="mx-auto text-gray-500" /> : 
                        <Droplets size={24} className="mx-auto text-blue-500" />}
                    </div>
                    <p className="text-sm text-gray-900">{day.high}</p>
                    <p className="text-xs text-gray-500">{day.low}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
          
          {/* Recent Activity */}
          <div className="bg-white rounded-lg shadow">
            <div className="border-b p-4 flex justify-between items-center">
              <h2 className="text-xl font-semibold text-gray-800">Recent Activity</h2>
              <button className="text-sm text-blue-600 hover:text-blue-800">View All</button>
            </div>
            <div className="p-4">
              <div className="space-y-4">
                {recentActivity.map(activity => (
                  <div key={activity.id} className="flex items-start gap-3 p-2 border-b">
                    <div className="bg-green-100 p-2 rounded-full mt-1">
                      <Check size={16} className="text-green-600" />
                    </div>
                    <div>
                      <p className="font-medium text-gray-800">{activity.action}</p>
                      <p className="text-sm text-gray-600">Crop: {activity.crop}</p>
                      <p className="text-xs text-gray-500">{activity.date}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
        
        {/* Footer */}
        <div className="mt-6 text-center text-sm text-green-600">
          © 2025 AgriEasy AI
        </div>
      </div>
    </div>
  );
};

export default Dashboard;