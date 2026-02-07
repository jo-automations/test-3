import { Bot, Mail, Phone, MapPin } from 'lucide-react';

interface FooterProps {
  onNavigate: (page: 'home' | 'services' | 'demo' | 'testimonials') => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="relative border-t border-gray-800 bg-gray-950">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <Bot className="w-8 h-8 text-cyan-400" strokeWidth={1.5} />
              <div>
                <div className="text-xl font-bold bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
                  JO Automations
                </div>
              </div>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed">
              AI-powered business solutions that transform your operations and drive growth.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <button
                  onClick={() => onNavigate('home')}
                  className="text-gray-400 hover:text-cyan-400 transition-colors text-sm"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('services')}
                  className="text-gray-400 hover:text-cyan-400 transition-colors text-sm"
                >
                  Services
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('demo')}
                  className="text-gray-400 hover:text-cyan-400 transition-colors text-sm"
                >
                  Demo
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('testimonials')}
                  className="text-gray-400 hover:text-cyan-400 transition-colors text-sm"
                >
                  Testimonials
                </button>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white font-semibold mb-4">Our Services</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>AI Chat Agents</li>
              <li>AI Receptionist</li>
              <li>Mass Outreach</li>
              <li>Website Development</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold mb-4">Contact Us</h3>
            <ul className="space-y-3">
              <li>
                <a
                  href="mailto:jo.automations@gmail.com"
                  className="flex items-center gap-2 text-gray-400 hover:text-cyan-400 transition-colors text-sm group"
                >
                  <Mail className="w-4 h-4 text-cyan-400" />
                  <span className="group-hover:underline">jo.automations@gmail.com</span>
                </a>
              </li>
              <li>
                <a
                  href="tel:803-974-1714"
                  className="flex items-center gap-2 text-gray-400 hover:text-cyan-400 transition-colors text-sm group"
                >
                  <Phone className="w-4 h-4 text-cyan-400" />
                  <span className="group-hover:underline">803-974-1714</span>
                </a>
              </li>
              <li className="flex items-start gap-2 text-gray-400 text-sm">
                <MapPin className="w-4 h-4 text-cyan-400 mt-0.5 flex-shrink-0" />
                <span>United States</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-gray-800 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-sm text-gray-500">
            © {new Date().getFullYear()} JO Automations. All rights reserved.
          </div>
          <div className="flex gap-6 text-sm text-gray-400">
            <a href="#" className="hover:text-cyan-400 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-cyan-400 transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
