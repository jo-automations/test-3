import { useState } from 'react';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import Features from './components/Features';
import Services from './components/Services';
import Demo from './components/Demo';
import Testimonials from './components/Testimonials';
import BookingForm from './components/BookingForm';
import Footer from './components/Footer';

function App() {
  const [showForm, setShowForm] = useState(false);
  const [currentPage, setCurrentPage] = useState<'home' | 'services' | 'demo' | 'testimonials'>('home');

  const handleNavigate = (page: 'home' | 'services' | 'demo' | 'testimonials') => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-gray-950 text-white overflow-hidden">
      <Navigation
        currentPage={currentPage}
        onNavigate={handleNavigate}
        onBookCall={() => setShowForm(true)}
      />

      {currentPage === 'home' && (
        <>
          <Hero onBookCall={() => setShowForm(true)} />
          <Features onBookCall={() => setShowForm(true)} />
        </>
      )}

      {currentPage === 'services' && (
        <Services onBookCall={() => setShowForm(true)} />
      )}

      {currentPage === 'demo' && (
        <Demo onBookCall={() => setShowForm(true)} />
      )}

      {currentPage === 'testimonials' && (
        <Testimonials onBookCall={() => setShowForm(true)} />
      )}

      <Footer onNavigate={handleNavigate} />

      <BookingForm isOpen={showForm} onClose={() => setShowForm(false)} />
    </div>
  );
}

export default App;
