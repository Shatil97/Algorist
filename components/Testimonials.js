import { useRef } from 'react';
import { useInView } from 'framer-motion';
import { SectionHeader, AnimatedCard } from './ui';

const testimonials = [
  {
    id: 1,
    name: 'Fabrizio Fernandez',
    role: 'Founder',
    company: 'TechStart Inc.',
    content: "Joining us @Algorist is responsive designer. That's the template we've all been waiting for. My website trust level is doing a happy dance.",
    avatar: 'FF',
  },
  {
    id: 2,
    name: 'Felix Beaumont',
    role: 'CTO',
    company: 'Growth Labs',
    content: "Shoutout to @Algorist. These creations are giving me serious design envy. The attention to detail and execution is impeccable.",
    avatar: 'FB',
  },
  {
    id: 3,
    name: 'Sarah Chen',
    role: 'Product Lead',
    company: 'Innovate Co.',
    content: "The team at Algorist transformed our vision into reality. Their design process is seamless, and the results exceeded expectations.",
    avatar: 'SC',
  },
];

export default function Testimonials() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section className="section-wrapper bg-dark-900" ref={ref}>
      <div className="section-container">
        <SectionHeader
          tag="Testimonials"
          title="What Our Clients Say"
          subtitle="Here's what people are saying about Algorist"
          isInView={isInView}
        />

        <div className="grid-cols-responsive-3">
          {testimonials.map((testimonial, index) => (
            <AnimatedCard 
              key={testimonial.id} 
              isInView={isInView} 
              index={index}
              hoverEffect={false}
            >
              {/* Author Info */}
              <div className="flex items-center gap-3 sm:gap-4 mb-4 sm:mb-6">
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-gradient-to-br from-primary/30 to-primary/10 flex items-center justify-center border border-white/10">
                  <span className="text-xs sm:text-sm font-semibold text-white">
                    {testimonial.avatar}
                  </span>
                </div>
                <div>
                  <h4 className="text-sm sm:text-base font-semibold text-white">
                    {testimonial.name}
                  </h4>
                  <p className="text-xs sm:text-sm text-gray-500">
                    {testimonial.role} at {testimonial.company}
                  </p>
                </div>
              </div>

              {/* Quote */}
              <p className="text-body flex-grow">
                &ldquo;{testimonial.content}&rdquo;
              </p>
            </AnimatedCard>
          ))}
        </div>
      </div>
    </section>
  );
}
