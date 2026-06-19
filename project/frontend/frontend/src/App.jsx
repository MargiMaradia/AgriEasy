import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Predictor from "./Page/Predictor";
import Dashboard from "./Page/dashboard";
import Sidebar from "./Page/sidebar";
import WeatherSearch from "./Page/wetherForecast";
function App() {
  return (
    <Router>
       <div className="flex">
        <Sidebar />
        <div className="flex-1 p-6">
      <Routes>
      <Route path="/" element={<Dashboard />} />
        <Route path="/predict" element={<Predictor />} />
        <Route path="/weather" element={<WeatherSearch />} />
      </Routes>
      </div>
      </div>
    </Router>
  );
}

export default App;
