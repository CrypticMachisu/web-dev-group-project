import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import ClubProfile from "./pages/ClubProfile";
import EventDetail from "./pages/EventDetail";
import MyEvents from "./pages/MyEvents";
import Dashboard from "./pages/Dashboard";

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/clubs/:clubId" element={<ClubProfile />} />
        <Route path="/events/:eventId" element={<EventDetail />} />
        <Route path="/my-events" element={<MyEvents />} />
        <Route path="/dashboard/:clubId" element={<Dashboard />} />
        <Route path="/dashboard" element={<Navigate to="/dashboard/club-01" replace />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}
