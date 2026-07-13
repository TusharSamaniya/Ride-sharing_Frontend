import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ProtectedRoute from './components/ProtectedRoute';
import RequireDriverProfile from './components/RequireDriverProfile';

import Home from './pages/public/Home';
import BookRidePreview from './pages/public/BookRidePreview';
import BecomeDriver from './pages/public/BecomeDriver';
import Safety from './pages/public/Safety';
import About from './pages/public/About';
import Login from './pages/public/Login';
import Signup from './pages/public/Signup';

import RiderBookRide from './pages/rider/BookRide';
import RiderMyRides from './pages/rider/MyRides';
import RiderAboutMe from './pages/rider/AboutMe';

import DriverAvailableRides from './pages/driver/AvailableRides';
import DriverCurrentRide from './pages/driver/CurrentRide';
import DriverEarnings from './pages/driver/Earnings';
import DriverAboutMe from './pages/driver/AboutMe';
import DriverOnboarding from './pages/driver/Onboarding';

export default function App() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/book-ride" element={<BookRidePreview />} />
          <Route path="/become-a-driver" element={<BecomeDriver />} />
          <Route path="/safety" element={<Safety />} />
          <Route path="/about" element={<About />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />

          <Route path="/rider/book" element={<ProtectedRoute role="RIDER"><RiderBookRide /></ProtectedRoute>} />
          <Route path="/rider/my-rides" element={<ProtectedRoute role="RIDER"><RiderMyRides /></ProtectedRoute>} />
          <Route path="/rider/about-me" element={<ProtectedRoute role="RIDER"><RiderAboutMe /></ProtectedRoute>} />

          <Route path="/driver/onboarding" element={<ProtectedRoute role="DRIVER"><DriverOnboarding /></ProtectedRoute>} />
          <Route path="/driver/available-rides" element={<ProtectedRoute role="DRIVER"><RequireDriverProfile><DriverAvailableRides /></RequireDriverProfile></ProtectedRoute>} />
          <Route path="/driver/current-ride" element={<ProtectedRoute role="DRIVER"><RequireDriverProfile><DriverCurrentRide /></RequireDriverProfile></ProtectedRoute>} />
          <Route path="/driver/earnings" element={<ProtectedRoute role="DRIVER"><RequireDriverProfile><DriverEarnings /></RequireDriverProfile></ProtectedRoute>} />
          <Route path="/driver/about-me" element={<ProtectedRoute role="DRIVER"><RequireDriverProfile><DriverAboutMe /></RequireDriverProfile></ProtectedRoute>} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}
