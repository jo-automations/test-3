import { MessageSquare, Phone, Globe, Send, Zap, Target } from 'lucide-react';

interface FeaturesProps {
  onBookCall: () => void;
}

const features = [
  {
    icon: MessageSquare,
    title: 'AI Chat Agents',
    description: 'Intelligent conversational AI for customer support, lead generation, CRM integration, and appointment setting. Handle unlimited conversations simultaneously.',
    highlights: ['24/7 Customer Support', 'Lead Qualification', 'CRM Integration', 'Smart Scheduling'],
  },
  {
    icon: Phone,
    title: 'AI Receptionist',
    description: 'Never miss a call again. Our AI receptionist handles incoming calls, schedules appointments, and routes inquiries with natural conversation.',
    highlights: ['Call Handling', 'Appointment Booking', 'Call Routing', 'Message Taking'],
  },
  {
    icon: Globe,
    title: 'Website Development',
    description: 'Modern, responsive websites built with cutting-edge technology. Optimized for performance, SEO, and conversion.',
    highlights: ['Custom Design', 'Mobile Responsive', 'SEO Optimized', 'Fast Loading'],
  },
  {
    icon: Send,
    title: 'Mass Outreach Systems',
    description: 'Personalized automated outreach at scale. Reach thousands while maintaining authentic, customized communication with each contact.',
    highlights: ['Email Automation', 'Personalization', 'Multi-Channel', 'Analytics Dashboard'],
  },
];

export default function Features({ onBookCall }: FeaturesProps) {
  return (
    <section id="features" className="relative py-32 px-6">
      {/* Background effects */}
      <div className="absolute inset-0 bg-gradient-to-b from-gray-950 via-gray-900 to-gray-950" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-cyan-500/5 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-cyan-500/10 border border-cyan-500/20 rounded-full mb-6">
            <Zap className="w-4 h-4 text-cyan-400" />
            <span className="text-sm text-cyan-400 font-medium">Our Solutions</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
              AI-Powered Solutions for
            </span>
            <br />
            <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
              Modern Businesses
            </span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Transform your operations with intelligent automation that scales with your business
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 gap-6 mb-20">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group relative bg-gradient-to-br from-gray-900/50 to-gray-800/30 backdrop-blur-sm border border-gray-800 rounded-2xl p-8 hover:border-cyan-500/50 transition-all duration-500 hover:shadow-[0_0_50px_rgba(6,182,212,0.15)]"
              style={{
                animation: `fadeInUp 0.6s ease-out ${index * 0.1}s both`,
              }}
            >
              {/* Glow effect on hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/0 to-blue-500/0 group-hover:from-cyan-500/5 group-hover:to-blue-500/5 rounded-2xl transition-all duration-500" />

              <div className="relative">
                {/* Icon */}
                <div className="w-14 h-14 bg-gradient-to-br from-cyan-500/20 to-blue-500/20 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <feature.icon className="w-7 h-7 text-cyan-400" strokeWidth={1.5} />
                </div>

                {/* Content */}
                <h3 className="text-2xl font-bold mb-4 text-white group-hover:text-cyan-400 transition-colors">
                  {feature.title}
                </h3>
                <p className="text-gray-400 mb-6 leading-relaxed">
                  {feature.description}
                </p>

                {/* Highlights */}
                <div className="grid grid-cols-2 gap-3">
                  {feature.highlights.map((highlight, i) => (
                    <div key={i} className="flex items-center gap-2 text-sm">
                      <Target className="w-4 h-4 text-cyan-400 flex-shrink-0" />
                      <span className="text-gray-300">{highlight}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="relative bg-gradient-to-br from-cyan-950/30 to-blue-950/30 backdrop-blur-sm border border-cyan-500/20 rounded-3xl p-12 text-center overflow-hidden">
          {/* Animated background */}
          <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/5 via-blue-500/5 to-cyan-500/5 animate-gradient" />

          <div className="relative z-10">
            <h3 className="text-3xl md:text-4xl font-bold mb-4">
              <span className="bg-gradient-to-r from-white to-cyan-100 bg-clip-text text-transparent">
                Ready to Automate Your Business?
              </span>
            </h3>
            <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
              Schedule a free consultation to discover how AI automation can transform your operations
            </p>
            <button
              onClick={onBookCall}
              className="group relative px-10 py-5 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-xl font-semibold text-lg overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-[0_0_50px_rgba(6,182,212,0.6)]"
            >
              <span className="relative z-10 flex items-center gap-2">
                Book Your Free Call Now
                <Zap className="w-5 h-5 group-hover:rotate-12 transition-transform" />
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-600 to-blue-600 opacity-0 group-hover:opacity-100 transition-opacity" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
