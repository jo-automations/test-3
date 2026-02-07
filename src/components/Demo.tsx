import { useState } from 'react';
import { MessageSquare, Phone, Mail, Calendar, CheckCircle2, Zap, TrendingUp } from 'lucide-react';

interface DemoProps {
  onBookCall: () => void;
}

export default function Demo({ onBookCall }: DemoProps) {
  const [activeDemo, setActiveDemo] = useState<'chat' | 'receptionist' | 'outreach'>('chat');

  const demos = {
    chat: {
      title: 'AI Chat Agent',
      description: 'Watch how our AI agent handles customer inquiries with human-like responses',
      icon: MessageSquare,
      messages: [
        { sender: 'customer', text: 'Hi, I need help with my order #12345' },
        { sender: 'ai', text: 'Hello! I\'d be happy to help you with order #12345. Let me pull up your information right now.' },
        { sender: 'ai', text: 'I see your order is currently in transit and expected to arrive by tomorrow at 3 PM. Would you like me to send you tracking updates?' },
        { sender: 'customer', text: 'Yes please, and can I change the delivery address?' },
        { sender: 'ai', text: 'Absolutely! I can help you update the delivery address. I\'ve created a secure link for you to modify the address. Since the package is already in transit, I\'ve also notified our logistics team to ensure a smooth redirect.' },
      ],
    },
    receptionist: {
      title: 'AI Receptionist',
      description: 'See how our AI handles phone calls and schedules appointments seamlessly',
      icon: Phone,
      messages: [
        { sender: 'ai', text: 'Good morning! Thank you for calling JO Automations. How may I assist you today?' },
        { sender: 'customer', text: 'I\'d like to schedule a consultation about your AI services.' },
        { sender: 'ai', text: 'Perfect! I\'d be happy to schedule that for you. May I have your name and email address?' },
        { sender: 'customer', text: 'Sure, it\'s John Smith, john@example.com' },
        { sender: 'ai', text: 'Thank you, John! I have availability this Thursday at 2 PM or Friday at 10 AM. Which works better for you?' },
        { sender: 'customer', text: 'Thursday at 2 PM works great.' },
        { sender: 'ai', text: 'Excellent! I\'ve scheduled your consultation for Thursday at 2 PM. You\'ll receive a confirmation email with a calendar invite and Zoom link shortly. Is there anything else I can help you with?' },
      ],
    },
    outreach: {
      title: 'Mass Outreach System',
      description: 'Experience personalized automated outreach that converts',
      icon: Mail,
      messages: [
        { sender: 'ai', text: 'Subject: Helping TechFlow Scale Customer Support\n\nHi Sarah,\n\nI noticed TechFlow recently expanded to 3 new markets - congratulations! With that growth, I imagine your support team is handling significantly more inquiries.\n\nWe helped a similar B2B SaaS company reduce response time from 12 hours to under 30 seconds using AI automation, while maintaining a 98% customer satisfaction score.\n\nWould you be open to a 15-minute call to explore how we could help TechFlow scale support without scaling headcount?\n\nBest regards,\nJO Automations Team' },
        { sender: 'customer', text: 'This is exactly what we need. Let\'s talk next week.' },
        { sender: 'ai', text: 'Fantastic! I\'ve sent you a calendar link with available slots next week. Looking forward to showing you how we can transform your support operations!' },
      ],
    },
  };

  const stats = [
    { icon: Zap, value: '90%', label: 'Reduction in Response Time' },
    { icon: TrendingUp, value: '3.5x', label: 'Increase in Lead Conversion' },
    { icon: CheckCircle2, value: '24/7', label: 'Availability with Zero Downtime' },
  ];

  const currentDemo = demos[activeDemo];
  const Icon = currentDemo.icon;

  return (
    <section id="demo" className="relative min-h-screen py-32 px-6 bg-gray-950">
      <div className="absolute top-1/3 left-0 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl animate-pulse-slow" />
      <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse-slow animation-delay-2000" />

      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <div className="inline-block px-4 py-2 bg-blue-500/10 border border-blue-500/30 rounded-full text-blue-400 text-sm font-semibold mb-6">
            SEE IT IN ACTION
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
              Experience the Power of
            </span>
            <br />
            <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
              AI Automation
            </span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Interactive demos showing real-world scenarios
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-4 mb-12">
          <button
            onClick={() => setActiveDemo('chat')}
            className={`flex items-center gap-2 px-6 py-3 rounded-lg font-semibold transition-all duration-300 ${
              activeDemo === 'chat'
                ? 'bg-gradient-to-r from-cyan-500 to-blue-500 text-white shadow-[0_0_30px_rgba(6,182,212,0.5)]'
                : 'bg-gray-800/50 text-gray-300 hover:bg-gray-800 border border-gray-700'
            }`}
          >
            <MessageSquare className="w-5 h-5" />
            Chat Agent
          </button>
          <button
            onClick={() => setActiveDemo('receptionist')}
            className={`flex items-center gap-2 px-6 py-3 rounded-lg font-semibold transition-all duration-300 ${
              activeDemo === 'receptionist'
                ? 'bg-gradient-to-r from-cyan-500 to-blue-500 text-white shadow-[0_0_30px_rgba(6,182,212,0.5)]'
                : 'bg-gray-800/50 text-gray-300 hover:bg-gray-800 border border-gray-700'
            }`}
          >
            <Phone className="w-5 h-5" />
            AI Receptionist
          </button>
          <button
            onClick={() => setActiveDemo('outreach')}
            className={`flex items-center gap-2 px-6 py-3 rounded-lg font-semibold transition-all duration-300 ${
              activeDemo === 'outreach'
                ? 'bg-gradient-to-r from-cyan-500 to-blue-500 text-white shadow-[0_0_30px_rgba(6,182,212,0.5)]'
                : 'bg-gray-800/50 text-gray-300 hover:bg-gray-800 border border-gray-700'
            }`}
          >
            <Mail className="w-5 h-5" />
            Mass Outreach
          </button>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 items-start">
          <div className="bg-gradient-to-br from-gray-900 to-gray-900/50 backdrop-blur-sm border border-gray-800 rounded-2xl p-8 hover:border-cyan-500/30 transition-all duration-500">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 rounded-lg">
                <Icon className="w-6 h-6 text-cyan-400" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-white">{currentDemo.title}</h3>
                <p className="text-gray-400 text-sm">{currentDemo.description}</p>
              </div>
            </div>

            <div className="space-y-4 max-h-[500px] overflow-y-auto pr-2 custom-scrollbar">
              {currentDemo.messages.map((message, index) => (
                <div
                  key={index}
                  className={`flex ${message.sender === 'ai' ? 'justify-start' : 'justify-end'} animate-fade-in-up`}
                  style={{ animationDelay: `${index * 0.15}s` }}
                >
                  <div
                    className={`max-w-[85%] px-4 py-3 rounded-2xl ${
                      message.sender === 'ai'
                        ? 'bg-gradient-to-r from-cyan-500/20 to-blue-500/20 border border-cyan-500/30 text-white'
                        : 'bg-gray-800 text-gray-200'
                    }`}
                  >
                    <p className="text-sm leading-relaxed whitespace-pre-line">{message.text}</p>
                    {message.sender === 'ai' && (
                      <div className="flex items-center gap-1 mt-2 text-xs text-cyan-400">
                        <Zap className="w-3 h-3" />
                        AI Response
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 pt-6 border-t border-gray-800">
              <div className="flex items-center gap-2 text-sm text-gray-400">
                <div className="flex items-center gap-1">
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                  <span>Live & Responding</span>
                </div>
                <span className="mx-2">•</span>
                <span>Avg. response time: &lt;2s</span>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-gradient-to-br from-gray-900 to-gray-900/50 backdrop-blur-sm border border-gray-800 rounded-2xl p-8">
              <h3 className="text-2xl font-bold text-white mb-6">Real Results</h3>
              <div className="space-y-6">
                {stats.map((stat, index) => {
                  const StatIcon = stat.icon;
                  return (
                    <div
                      key={index}
                      className="flex items-start gap-4 p-4 bg-gray-800/50 rounded-xl hover:bg-gray-800/80 transition-all duration-300"
                    >
                      <div className="p-3 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 rounded-lg">
                        <StatIcon className="w-6 h-6 text-cyan-400" />
                      </div>
                      <div>
                        <div className="text-3xl font-bold bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent mb-1">
                          {stat.value}
                        </div>
                        <div className="text-gray-400">{stat.label}</div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="bg-gradient-to-r from-cyan-500/10 to-blue-500/10 border border-cyan-500/30 rounded-2xl p-8">
              <Calendar className="w-12 h-12 text-cyan-400 mb-4" />
              <h3 className="text-2xl font-bold text-white mb-2">Ready to Transform Your Business?</h3>
              <p className="text-gray-300 mb-6">
                Schedule a personalized demo and see how AI automation can revolutionize your operations.
              </p>
              <button
                onClick={onBookCall}
                className="w-full px-6 py-4 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-lg font-semibold hover:scale-105 transition-transform duration-300 hover:shadow-[0_0_40px_rgba(6,182,212,0.6)]"
              >
                Book Your Free Consultation
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
