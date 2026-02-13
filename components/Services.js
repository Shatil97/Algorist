import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { SectionHeader, AnimatedCard } from './ui';

const services = [
  {
    title: 'Brand Identity Studio',
    description: 'Distinct visual identities that build recognition and lasting first impressions. We create memorable brands that communicate your unique value proposition.',
    features: [
      'Logo design',
      'Brand color and typography',
      'Brand guidelines',
      'Social media kit',
    ],
    price: 'Starting From',
    amount: '199',
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
      </svg>
    ),
  },
  {
    title: 'Experience Design',
    description: 'Clean, intuitive interfaces that guide user interaction effortlessly. We design experiences that convert visitors into customers.',
    features: [
      'Interface design (2-5 pages)',
      'User flow and wireframes',
      'Design systems and components',
    ],
    price: 'Starting From',
    amount: '200',
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z" />
      </svg>
    ),
  },
  {
    title: 'Digital Presence',
    description: 'Websites designed to look professional and perform smoothly across devices. We build digital presence that establishes credibility.',
    features: [
      'UI/UX design',
      'Responsive layouts',
      'Landing pages or multi-page websites',
      'Performance and usability optimization',
    ],
    price: 'Starting From',
    amount: '350',
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
      </svg>
    ),
  },
  {
    title: 'Custom Engine',
    description: 'Tailored systems and digital platforms built around your exact needs. We engineer solutions that scale with your business.',
    features: [
      'Strategy and product design',
      'Web and App development',
      'Branding and visual identity',
      'Automation and digital systems',
    ],
    price: 'Custom Quote',
    amount: null,
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
  },
];

export default function Services() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="services" className="section-wrapper bg-dark-900" ref={ref}>
      <div className="section-container">
        <SectionHeader
          tag="Our Services"
          title="What We Offer"
          subtitle="We craft digital experiences that look beautiful, function flawlessly, and grow autonomously through elite engineering and strategic design."
          isInView={isInView}
        />

        {/* Services Grid */}
        <div className="grid-cols-responsive-4">
          {services.map((service, index) => (
            <AnimatedCard 
              key={service.title} 
              isInView={isInView} 
              index={index}
            >
              {/* Icon */}
              <div className="text-gray-400 group-hover:text-primary transition-colors duration-300 mb-3 sm:mb-4">
                {service.icon}
              </div>

              {/* Title */}
              <h3 className="text-lg sm:text-xl font-semibold text-white mb-2 sm:mb-3">
                {service.title}
              </h3>

              {/* Description */}
              <p className="text-body flex-grow mb-4 sm:mb-6">
                {service.description}
              </p>

              {/* Price */}
              <div className="mb-4 sm:mb-6">
                <p className="text-gray-500 text-xs mb-1">{service.price}</p>
                {service.amount ? (
                  <div className="flex items-baseline gap-1">
                    <span className="text-2xl font-bold text-white">{service.amount}</span>
                    <span className="text-gray-400 text-sm">USD</span>
                  </div>
                ) : (
                  <span className="text-lg font-semibold text-primary">Get in touch</span>
                )}
              </div>

              {/* CTA Button */}
              <motion.a
                href="#contact"
                className="btn-secondary text-sm text-center w-full"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                Book a free call
              </motion.a>

              {/* Features */}
              <div className="mt-6 pt-6 border-t border-white/5">
                <ul className="space-y-3">
                  {service.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm text-gray-400">
                      <svg className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            </AnimatedCard>
          ))}
        </div>
      </div>
    </section>
  );
}
