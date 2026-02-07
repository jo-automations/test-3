import { Bot } from 'lucide-react';

interface NavigationProps {
  currentPage: 'home' | 'services' | 'demo' | 'testimonials';
  onNavigate: (page: 'home' | 'services' | 'demo' | 'testimonials') => void;
  onBookCall: () => void;
}

export default function Navigation({ currentPage, onNavigate, onBookCall }: NavigationProps) {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-gray-950/80 backdrop-blur-lg border-b border-gray-800">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => onNavigate('home')}>
          <Bot className="w-8 h-8 text-cyan-400" strokeWidth={1.5} />
          <span className="text-xl font-bold bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
            JO Automations
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => onNavigate('home')}
            className={`px-6 py-2 rounded-lg font-medium transition-all duration-300 ${
              currentPage === 'home'
                ? 'text-cyan-400'
                : 'text-gray-300 hover:text-white'
            }`}
          >
            Home
          </button>
          <button
            onClick={() => onNavigate('services')}
            className={`px-6 py-2 rounded-lg font-medium transition-all duration-300 ${
              currentPage === 'services'
                ? 'text-cyan-400'
                : 'text-gray-300 hover:text-white'
            }`}
          >
            Services
          </button>
          <button
            onClick={() => onNavigate('demo')}
            className={`px-6 py-2 rounded-lg font-medium transition-all duration-300 ${
              currentPage === 'demo'
                ? 'text-cyan-400'
                : 'text-gray-300 hover:text-white'
            }`}
          >
            Demo
          </button>
          <button
            onClick={() => onNavigate('testimonials')}
            className={`px-6 py-2 rounded-lg font-medium transition-all duration-300 ${
              currentPage === 'testimonials'
                ? 'text-cyan-400'
                : 'text-gray-300 hover:text-white'
            }`}
          >
            Testimonials
          </button>
          <button
            onClick={onBookCall}
            className="ml-4 px-6 py-2 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-lg font-semibold hover:scale-105 transition-all duration-300 hover:shadow-[0_0_30px_rgba(6,182,212,0.6)]"
          >
            Book a Call
          </button>
        </div>
      </div>
    </nav>
  );
}
