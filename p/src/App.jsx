import { Routes, Route } from 'react-router-dom';
import AppNavbar from './components/AppNavbar.jsx';
import Footer from './components/Footer.jsx';
import Home from './pages/Home.jsx';
import Doctors from './pages/Doctors.jsx';
import DoctorDetail from './pages/DoctorDetail.jsx';
import Book from './pages/Book.jsx';
import MyAppointments from './pages/MyAppointments.jsx';
import About from './pages/About.jsx';
import NotFound from './pages/NotFound.jsx';
export default function App() {
  return (
    <>
      <a href="#main" className="visually-hidden-focusable">Skip to content</a>
      <AppNavbar />
      <main id="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/doctors" element={<Doctors />} />
          <Route path="/doctors/:id" element={<DoctorDetail />} />
          <Route path="/book" element={<Book />} />
          <Route path="/book/:id" element={<Book />} />
          <Route path="/appointments" element={<MyAppointments />} />
          <Route path="/about" element={<About />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}
