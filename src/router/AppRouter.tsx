import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Public Pages
import Home from '../pages/public/home.tsx';
import About from '../pages/public/about.tsx';
import Contact from '../pages/public/contact.tsx';
import Register from '../pages/public/register.tsx';
import RegisterSuccess from '../pages/public/register-success.tsx';
import Login from '../pages/public/login.tsx';

// CHW Pages
import ChwDashboard from '../pages/chw/chw-dashboard.tsx';
import ChwAppointments from '../pages/chw/chw-appointments.tsx';
import ChwMissed from '../pages/chw/chw-missed.tsx';
import ChwEmergencies from '../pages/chw/chw-emergencies.tsx';
import ChwReports from '../pages/chw/chw-reports.tsx';
import ChwProfile from '../pages/chw/chw-profile.tsx';

// Hospital Pages
import HospitalDashboard from '../pages/hospital/hospital-dashboard.tsx';
import HospitalCoverage from '../pages/hospital/hospital-coverage.tsx';
import HospitalChwPerformance from '../pages/hospital/hospital-chw-performance.tsx';
import HospitalAppointments from '../pages/hospital/hospital-appointments.tsx';
import HospitalAmbulance from '../pages/hospital/hospital-ambulance.tsx';
import HospitalReports from '../pages/hospital/hospital-reports.tsx';

// Utility Pages
import NotFound from '../pages/not-found';
import Unauthorized from '../pages/unauthorized';

const AppRouter: React.FC = () => {
  return (
    <Router>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/register" element={<Register />} />
        <Route path="/register/success" element={<RegisterSuccess />} />
        <Route path="/login" element={<Login />} />

        {/* CHW Routes */}
        <Route path="/chw" element={<ChwDashboard />} />
        <Route path="/chw/appointments" element={<ChwAppointments />} />
        <Route path="/chw/missed" element={<ChwMissed />} />
        <Route path="/chw/emergencies" element={<ChwEmergencies />} />
        <Route path="/chw/reports" element={<ChwReports />} />
        <Route path="/chw/profile" element={<ChwProfile />} />

        {/* Hospital Routes */}
        <Route path="/hospital" element={<HospitalDashboard />} />
        <Route path="/hospital/coverage" element={<HospitalCoverage />} />
        <Route path="/hospital/chw-performance" element={<HospitalChwPerformance />} />
        <Route path="/hospital/appointments" element={<HospitalAppointments />} />
        <Route path="/hospital/ambulance" element={<HospitalAmbulance />} />
        <Route path="/hospital/reports" element={<HospitalReports />} />

        {/* Utility Routes */}
        <Route path="/unauthorized" element={<Unauthorized />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Router>
  );
};

export default AppRouter;
