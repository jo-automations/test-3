import { Star, Quote } from 'lucide-react';

interface TestimonialsProps {
  onBookCall: () => void;
}

const testimonials = [
  {
    name: 'Sarah Chen',
    role: 'CEO',
    company: 'TechFlow Solutions',
    image: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=200',
    content: 'JO Automations transformed our customer support. Response times dropped from 12 hours to under 30 seconds, and our satisfaction scores jumped to 98%. The AI handles complex queries flawlessly.',
    rating: 5,
    result: '90% reduction in response time',
  },
  {
    name: 'Michael Rodriguez',
    role: 'Director of Sales',
    company: 'Growth Dynamics',
    image: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=200',
    content: 'The AI receptionist is incredible. It handles our incoming calls professionally, schedules appointments seamlessly, and never misses a lead. Our conversion rate increased by 45% in just two months.',
    rating: 5,
    result: '45% increase in conversions',
  },
  {
    name: 'Emily Watson',
    role: 'Marketing Manager',
    company: 'Digital Ventures',
    image: 'https://images.pexels.com/photos/1181690/pexels-photo-1181690.jpeg?auto=compress&cs=tinysrgb&w=200',
    content: 'Their mass outreach system is a game-changer. Personalized at scale, genuine engagement, and incredible results. We generated 200+ qualified leads in the first month alone.',
    rating: 5,
    result: '200+ qualified leads monthly',
  },
  {
    name: 'David Park',
    role: 'Founder',
    company: 'StartUp Labs',
    image: 'https://images.pexels.com/photos/1516680/pexels-photo-1516680.jpeg?auto=compress&cs=tinysrgb&w=200',
    content: 'As a startup, we needed to scale fast without breaking the bank. JO Automations gave us enterprise-level customer service at a fraction of the cost. Best investment we made.',
    rating: 5,
    result: '70% cost savings',
  },
  {
    name: 'Jennifer Martinez',
    role: 'Operations Director',
    company: 'HealthTech Pro',
    image: 'https://images.pexels.com/photos/1181424/pexels-photo-1181424.jpeg?auto=compress&cs=tinysrgb&w=200',
    content: 'The AI chat agent integrates perfectly with our CRM. Patient inquiries are handled instantly, appointments are scheduled automatically, and our staff can focus on providing care.',
    rating: 5,
    result: '24/7 patient support',
  },
  {
    name: 'Robert Kim',
    role: 'VP of Customer Success',
    company: 'CloudSync Inc',
    image: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=200',
    content: 'We were skeptical at first, but the results speak for themselves. Our support team handles 3x more customers with the same headcount. The AI is smart, accurate, and constantly learning.',
    rating: 5,
    result: '3x productivity increase',
  },
  {
    name: 'Amanda Foster',
    role: 'Chief Marketing Officer',
    company: 'Innovate Media',
    image: 'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=200',
    content: 'The personalized outreach campaigns generated more engagement than anything we tried before. The AI understands context and crafts messages that actually resonate with prospects.',
    rating: 5,
    result: '85% open rate',
  },
  {
    name: 'Thomas Anderson',
    role: 'Sales Manager',
    company: 'Enterprise Solutions Co',
    image: 'https://images.pexels.com/photos/1516695/pexels-photo-1516695.jpeg?auto=compress&cs=tinysrgb&w=200',
    content: 'Lead generation was always our bottleneck. Now with AI automation, we qualify leads instantly, schedule demos automatically, and our sales team closes more deals than ever.',
    rating: 5,
    result: '$2M in new pipeline',
  },
  {
    name: 'Lisa Thompson',
    role: 'Customer Experience Manager',
    company: 'Retail Innovations',
    image: 'https://images.pexels.com/photos/1181519/pexels-photo-1181519.jpeg?auto=compress&cs=tinysrgb&w=200',
    content: 'Our customers love the instant responses. The AI handles returns, exchanges, and product questions better than we expected. Customer satisfaction scores have never been higher.',
    rating: 5,
    result: '96% satisfaction score',
  },
  {
    name: 'James Wilson',
    role: 'Managing Partner',
    company: 'Legal Associates',
    image: 'https://images.pexels.com/photos/1043474/pexels-photo-1043474.jpeg?auto=compress&cs=tinysrgb&w=200',
    content: 'The AI receptionist handles client intake professionally and efficiently. It schedules consultations, collects case details, and ensures no potential client falls through the cracks.',
    rating: 5,
    result: 'Zero missed opportunities',
  },
  {
    name: 'Maria Garcia',
    role: 'Head of Growth',
    company: 'SaaS Accelerator',
    image: 'https://images.pexels.com/photos/1181690/pexels-photo-1181690.jpeg?auto=compress&cs=tinysrgb&w=200',
    content: 'We scaled from 100 to 1000 customers without adding support staff. The AI automation handles onboarding, support tickets, and product questions seamlessly. Truly transformative.',
    rating: 5,
    result: '10x customer growth',
  },
  {
    name: 'Kevin Brown',
    role: 'Co-Founder',
    company: 'EduTech Solutions',
    image: 'https://images.pexels.com/photos/1516680/pexels-photo-1516680.jpeg?auto=compress&cs=tinysrgb&w=200',
    content: 'Student inquiries come in 24/7 and the AI handles them all. Enrollment questions, course details, technical support - all automated. Parents and students are impressed with our responsiveness.',
    rating: 5,
    result: '24/7 student support',
  },
];

export default function Testimonials({ onBookCall }: TestimonialsProps) {
  return (
    <section className="relative min-h-screen py-32 px-6 bg-gray-950">
      <div className="absolute top-1/4 left-0 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl animate-pulse-slow" />
      <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse-slow animation-delay-2000" />

      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="text-center mb-16 animate-fade-in">
          <div className="inline-block px-4 py-2 bg-blue-500/10 border border-blue-500/30 rounded-full text-blue-400 text-sm font-semibold mb-6">
            SUCCESS STORIES
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
              Trusted by Industry Leaders
            </span>
            <br />
            <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
              Across the Globe
            </span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            See how businesses are transforming their operations with AI automation
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-gray-900 to-gray-900/50 backdrop-blur-sm border border-gray-800 rounded-2xl p-6 hover:border-cyan-500/30 transition-all duration-500 hover:scale-105 animate-fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex items-start gap-4 mb-4">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-14 h-14 rounded-full object-cover border-2 border-cyan-500/30"
                />
                <div className="flex-1">
                  <h3 className="font-semibold text-white mb-1">{testimonial.name}</h3>
                  <p className="text-sm text-gray-400">{testimonial.role}</p>
                  <p className="text-sm text-cyan-400">{testimonial.company}</p>
                </div>
              </div>

              <div className="flex gap-1 mb-3">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-cyan-400 text-cyan-400" />
                ))}
              </div>

              <Quote className="w-8 h-8 text-cyan-500/30 mb-2" />
              <p className="text-gray-300 text-sm leading-relaxed mb-4">{testimonial.content}</p>

              <div className="pt-4 border-t border-gray-800">
                <div className="inline-block px-3 py-1 bg-cyan-500/10 border border-cyan-500/30 rounded-full text-cyan-400 text-xs font-semibold">
                  {testimonial.result}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-gradient-to-r from-cyan-500/10 to-blue-500/10 border border-cyan-500/30 rounded-2xl p-12 text-center mb-12">
          <h3 className="text-3xl font-bold text-white mb-4">Ready to Join Them?</h3>
          <p className="text-gray-300 text-lg mb-8 max-w-2xl mx-auto">
            Transform your business with AI automation that delivers real results. Book a free consultation to see how we can help.
          </p>
          <button
            onClick={onBookCall}
            className="px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-lg font-semibold text-lg hover:scale-105 transition-all duration-300 hover:shadow-[0_0_40px_rgba(6,182,212,0.6)]"
          >
            Book Your Free Consultation
          </button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div>
            <div className="text-4xl font-bold bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent mb-2">
              100+
            </div>
            <div className="text-gray-400">Happy Clients</div>
          </div>
          <div>
            <div className="text-4xl font-bold bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent mb-2">
              4.9/5
            </div>
            <div className="text-gray-400">Average Rating</div>
          </div>
          <div>
            <div className="text-4xl font-bold bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent mb-2">
              $50M+
            </div>
            <div className="text-gray-400">Revenue Generated</div>
          </div>
          <div>
            <div className="text-4xl font-bold bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent mb-2">
              99.9%
            </div>
            <div className="text-gray-400">Uptime</div>
          </div>
        </div>
      </div>
    </section>
  );
}
