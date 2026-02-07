import { MessageSquare, Phone, Mail, Globe, Calendar, Users, Zap, TrendingUp, Shield, Clock } from 'lucide-react';

interface ServicesProps {
  onBookCall: () => void;
}

export default function Services({ onBookCall }: ServicesProps) {
  const services = [
    {
      icon: MessageSquare,
      title: 'AI Chat Agents',
      description: 'Intelligent conversational AI that handles customer inquiries 24/7 with human-like responses.',
      features: [
        'Customer Support Automation',
        'Lead Generation & Qualification',
        'CRM Integration',
        'Appointment Scheduling',
        'Multi-language Support',
        'Custom Training on Your Data',
      ],
      benefits: [
        '90% reduction in response time',
        '24/7 availability',
        'Unlimited concurrent conversations',
      ],
    },
    {
      icon: Phone,
      title: 'AI Receptionist',
      description: 'Your virtual receptionist that never misses a call, schedules appointments, and qualifies leads automatically.',
      features: [
        'Inbound Call Handling',
        'Appointment Scheduling',
        'Call Routing & Transfer',
        'Lead Qualification',
        'Calendar Integration',
        'SMS Follow-ups',
      ],
      benefits: [
        'Zero missed calls',
        'Professional call handling',
        '45% increase in conversions',
      ],
    },
    {
      icon: Mail,
      title: 'Mass Outreach Systems',
      description: 'Personalized automated outreach at scale that generates qualified leads and drives engagement.',
      features: [
        'Personalized Email Campaigns',
        'LinkedIn Automation',
        'SMS Outreach',
        'Multi-channel Sequences',
        'A/B Testing',
        'Advanced Analytics',
      ],
      benefits: [
        '200+ qualified leads monthly',
        '85% open rates',
        '3.5x increase in engagement',
      ],
    },
    {
      icon: Globe,
      title: 'Website Development',
      description: 'Modern, high-converting websites optimized for AI automation integration and business growth.',
      features: [
        'Custom Design & Development',
        'AI Chatbot Integration',
        'Lead Capture Forms',
        'Analytics & Tracking',
        'Mobile Responsive',
        'SEO Optimization',
      ],
      benefits: [
        'Conversion-optimized design',
        'Seamless AI integration',
        'Fast loading speeds',
      ],
    },
  ];

  const processSteps = [
    {
      number: '01',
      title: 'Discovery Call',
      description: 'We discuss your business needs, challenges, and automation goals.',
    },
    {
      number: '02',
      title: 'Strategy & Design',
      description: 'Our team creates a customized AI automation strategy tailored to your business.',
    },
    {
      number: '03',
      title: 'Implementation',
      description: 'We build, integrate, and deploy your AI solutions with minimal disruption.',
    },
    {
      number: '04',
      title: 'Training & Support',
      description: 'Comprehensive training and ongoing support to ensure your success.',
    },
  ];

  const whyChooseUs = [
    { icon: Zap, title: 'Fast Implementation', description: 'Get up and running in weeks, not months' },
    { icon: Shield, title: 'Enterprise Security', description: 'Bank-level encryption and data protection' },
    { icon: Clock, title: '24/7 Support', description: 'Our team is always here to help you succeed' },
    { icon: TrendingUp, title: 'Proven Results', description: 'Track record of delivering 3x ROI on average' },
  ];

  return (
    <section className="relative min-h-screen py-32 px-6 bg-gray-950">
      <div className="absolute top-1/4 left-0 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl animate-pulse-slow" />
      <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse-slow animation-delay-2000" />

      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="text-center mb-16 animate-fade-in">
          <div className="inline-block px-4 py-2 bg-blue-500/10 border border-blue-500/30 rounded-full text-blue-400 text-sm font-semibold mb-6">
            OUR SERVICES
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
              Comprehensive AI Solutions
            </span>
            <br />
            <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
              For Every Business Need
            </span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            From customer support to lead generation, we automate your business operations end-to-end
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-20">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className="bg-gradient-to-br from-gray-900 to-gray-900/50 backdrop-blur-sm border border-gray-800 rounded-2xl p-8 hover:border-cyan-500/30 transition-all duration-500 hover:scale-105 animate-fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex items-start gap-4 mb-6">
                  <div className="p-4 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 rounded-xl">
                    <Icon className="w-8 h-8 text-cyan-400" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-white mb-2">{service.title}</h3>
                    <p className="text-gray-400">{service.description}</p>
                  </div>
                </div>

                <div className="mb-6">
                  <h4 className="text-sm font-semibold text-cyan-400 mb-3">KEY FEATURES</h4>
                  <ul className="space-y-2">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-gray-300 text-sm">
                        <div className="w-1.5 h-1.5 bg-cyan-400 rounded-full mt-2 flex-shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-6 border-t border-gray-800">
                  <h4 className="text-sm font-semibold text-blue-400 mb-3">BENEFITS</h4>
                  <div className="space-y-2">
                    {service.benefits.map((benefit, idx) => (
                      <div key={idx} className="inline-block px-3 py-1 bg-blue-500/10 border border-blue-500/30 rounded-full text-blue-300 text-xs font-semibold mr-2 mb-2">
                        {benefit}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mb-20">
          <div className="text-center mb-12">
            <h3 className="text-3xl md:text-4xl font-bold mb-4 bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
              Our Process
            </h3>
            <p className="text-gray-400">Simple, efficient, and designed for your success</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {processSteps.map((step, index) => (
              <div
                key={index}
                className="relative bg-gradient-to-br from-gray-900 to-gray-900/50 backdrop-blur-sm border border-gray-800 rounded-2xl p-6 hover:border-cyan-500/30 transition-all duration-500"
              >
                <div className="text-6xl font-bold bg-gradient-to-r from-cyan-500/20 to-blue-500/20 bg-clip-text text-transparent mb-4">
                  {step.number}
                </div>
                <h4 className="text-xl font-bold text-white mb-2">{step.title}</h4>
                <p className="text-gray-400 text-sm">{step.description}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mb-12">
          <div className="text-center mb-12">
            <h3 className="text-3xl md:text-4xl font-bold mb-4 bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
              Why Choose JO Automations
            </h3>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {whyChooseUs.map((item, index) => {
              const Icon = item.icon;
              return (
                <div
                  key={index}
                  className="bg-gradient-to-br from-gray-900 to-gray-900/50 backdrop-blur-sm border border-gray-800 rounded-2xl p-6 text-center hover:border-cyan-500/30 transition-all duration-500"
                >
                  <div className="inline-block p-4 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 rounded-xl mb-4">
                    <Icon className="w-8 h-8 text-cyan-400" />
                  </div>
                  <h4 className="text-lg font-bold text-white mb-2">{item.title}</h4>
                  <p className="text-gray-400 text-sm">{item.description}</p>
                </div>
              );
            })}
          </div>
        </div>

        <div className="bg-gradient-to-r from-cyan-500/10 to-blue-500/10 border border-cyan-500/30 rounded-2xl p-12 text-center">
          <Users className="w-16 h-16 text-cyan-400 mx-auto mb-6" />
          <h3 className="text-3xl font-bold text-white mb-4">Ready to Automate Your Business?</h3>
          <p className="text-gray-300 text-lg mb-8 max-w-2xl mx-auto">
            Join 100+ businesses that have transformed their operations with our AI automation solutions.
          </p>
          <button
            onClick={onBookCall}
            className="px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-lg font-semibold text-lg hover:scale-105 transition-all duration-300 hover:shadow-[0_0_40px_rgba(6,182,212,0.6)]"
          >
            Schedule Your Free Consultation
          </button>
        </div>
      </div>
    </section>
  );
}
