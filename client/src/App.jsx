import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';
import Students from './pages/Students';
import Courses from './pages/Courses';

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-linen relative">
        {/* Paper texture + warm ambient glows */}
        <div className="linen-texture" />
        <div className="warm-glow w-[600px] h-[600px] -top-64 -right-64 bg-terra-pale/40" />
        <div className="warm-glow w-[500px] h-[500px] top-1/2 -left-64 bg-olive-pale/30" />
        <div className="warm-glow w-[300px] h-[300px] bottom-0 right-1/4 bg-sand-pale/30" />

        <div className="relative z-10">
          <Navbar />
          <main className="max-w-7xl mx-auto px-6 lg:px-8 py-8">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/students" element={<Students />} />
              <Route path="/courses" element={<Courses />} />
            </Routes>
          </main>
        </div>
      </div>
    </BrowserRouter>
  );
}
