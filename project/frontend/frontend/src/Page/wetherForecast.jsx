import React, { useState, useEffect } from "react";
import axios from "axios";

const WeatherForecast = () => {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const API_KEY = "ef331e5c5cd2eb9c2359c443f0b54cc0"; // Replace with your API key

  useEffect(() => {
    if ("geolocation" in navigator) {
      setLoading(true);
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          const { latitude, longitude } = position.coords;
          await fetchWeather(latitude, longitude);
        },
        (err) => {
          setError("Location access denied. Please enable location services.");
          setLoading(false);
        }
      );
    } else {
      setError("Geolocation is not supported by your browser.");
    }
  }, []);

  const fetchWeather = async (lat, lon) => {
    try {
      const response = await axios.get(
        `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`
      );
      console.log(response.data);
      setWeather(response.data);
      setLoading(false);
    } catch (err) {
      console.error("Error fetching weather:", err.response ? err.response.data : err.message);
      setError("Error fetching weather data.");
      setLoading(false);
    }
  };

  const getWeatherIcon = (condition) => {
    if (!condition) return "🌤️";
    
    const code = condition.toLowerCase();
    if (code.includes("rain") || code.includes("drizzle")) return "🌧️";
    if (code.includes("thunderstorm")) return "⛈️";
    if (code.includes("snow")) return "❄️";
    if (code.includes("mist") || code.includes("fog")) return "🌫️";
    if (code.includes("clear")) return "☀️";
    if (code.includes("cloud")) return "☁️";
    return "🌤️";
  };

  const getCropRecommendation = () => {
    if (!weather) return null;
    
    const temp = weather.main.temp;
    const humidity = weather.main.humidity;
    const condition = weather.weather[0].main.toLowerCase();
    
    if (temp > 30) return "Consider additional irrigation for heat-sensitive crops.";
    if (temp < 10) return "Protect frost-sensitive crops tonight.";
    if (humidity > 80 && (condition.includes("rain") || condition.includes("drizzle"))) 
      return "Monitor for fungal disease risk due to high humidity.";
    if (condition.includes("clear") && temp > 20) 
      return "Ideal conditions for photosynthesis and growth.";
    
    return "Current conditions are suitable for most crops.";
  };

  return (
    <div className=" h-162  max-w-md mx-auto bg-gradient-to-b from-green-50 to-blue-50 rounded-xl shadow-lg overflow-hidden">
      <div className="bg-gradient-to-r from-green-600 to-green-800 p-4 text-white">
        <h2 className="text-2xl font-bold text-center">Field Weather Conditions</h2>
        <p className="text-center text-green-100 text-sm">For optimal crop management</p>
      </div>
      
      {loading && (
        <div className="p-6 text-center">
          <div className="animate-pulse flex flex-col items-center">
            <div className="rounded-full bg-green-200 h-16 w-16 mb-4"></div>
            <div className="h-4 bg-green-200 rounded w-3/4 mb-2"></div>
            <div className="h-4 bg-green-200 rounded w-1/2"></div>
          </div>
          <p className="mt-4 text-green-800">Analyzing field conditions...</p>
        </div>
      )}
      
      {error && (
        <div className="p-6 border-t border-gray-200">
          <div className="bg-red-50 p-4 rounded-lg border border-red-200">
            <p className="text-red-700 text-center">{error}</p>
            <p className="text-red-500 text-center text-sm mt-2">Weather data is essential for crop analysis</p>
          </div>
        </div>
      )}
      
      {weather && !loading && (
        <div className="p-6">
          <div className="flex items-center justify-center mb-6">
            <div className="text-5xl mr-4">
              {getWeatherIcon(weather.weather[0].description)}
            </div>
            <div>
              <h3 className="text-xl font-semibold text-green-800">{weather.name}</h3>
              <p className="text-gray-600">{weather.weather[0].description}</p>
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-4 mb-6">
            <div className="bg-white p-4 rounded-lg shadow-sm border border-green-100">
              <p className="text-sm text-gray-500">Temperature</p>
              <p className="text-2xl font-bold text-green-700">{weather.main.temp}°C</p>
            </div>
            <div className="bg-white p-4 rounded-lg shadow-sm border border-green-100">
              <p className="text-sm text-gray-500">Humidity</p>
              <p className="text-2xl font-bold text-blue-700">{weather.main.humidity}%</p>
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-4 mb-6">
            <div className="bg-white p-4 rounded-lg shadow-sm border border-green-100">
              <p className="text-sm text-gray-500">Wind</p>
              <p className="text-xl font-bold text-gray-700">{weather.wind.speed} m/s</p>
            </div>
            <div className="bg-white p-4 rounded-lg shadow-sm border border-green-100">
              <p className="text-sm text-gray-500">Pressure</p>
              <p className="text-xl font-bold text-gray-700">{weather.main.pressure} hPa</p>
            </div>
          </div>
          
          <div className="bg-green-50 p-4 rounded-lg border border-green-200 mt-4">
            <h4 className="font-semibold text-green-800 mb-1">Crop Insight:</h4>
            <p className="text-gray-700">{getCropRecommendation()}</p>
          </div>
          
          <p className="text-xs text-gray-500 text-center mt-6">
            Last updated: {new Date().toLocaleTimeString()}
          </p>
        </div>
      )}
    </div>
  );
};

export default WeatherForecast;