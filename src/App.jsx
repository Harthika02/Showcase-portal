import { Route, Routes, Navigate } from 'react-router-dom';
import './App.css';
import Navbar from './components/Navbar';

import Home from './pages/Home';
import SuccessStories from "./pages/SuccessStories";
import LiveProjects from "./pages/LiveProjects";
import VideoTestimonials from "./components/VideoTestimonials";
import Event from "./components/Event";
import AboutUs from "./pages/AboutUs";
import Contact from "./pages/Contact";
import Technologies from "./components/Technologies";
import Footer from './components/Footer';
import Login from './components/Login';

function App() {
  return (
      <div className="app-page">
        <Navbar />
        <main className="app-main">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="*" element={ <Navigate replace to="/" /> } />
            <Route path="/success-stories" element={<SuccessStories />} />
            <Route path="/live-projects" element={<LiveProjects />} />
            <Route path="/video-testimonials" element={<VideoTestimonials />} />
            <Route path="/event" element={<Event />} />
            <Route path="/technologies" element={<Technologies />} />
            <Route path="/about" element={<AboutUs />} />
            <Route path="/login" element={<Login />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>
        <Footer/>
      </div>
  );
}

export default App;
