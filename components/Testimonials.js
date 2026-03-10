import { useRef } from 'react';
import { useInView } from 'framer-motion';
import { SectionHeader, AnimatedCard } from './ui';

const testimonials = [
  {
    id: 1,
    name: 'James Harlow',
    role: 'Founder',
    company: '',
    content: "I was not expecting this level of work. Algorist just gets it — showed them the idea, they ran with it. The platform looks insane.",
    avatar: 'JH',
  },
  {
    id: 2,
    name: 'Dr. Julian Vance',
    role: 'Doctor',
    company: 'JV Integrative Health',
    content: "Patients walk in already trusting me — that's all @Algorist Before this page, I was invisible online. Now new patients show up knowing my story before I even say a word..",
    avatar: 'Dr.JV',
  },
  {
    id: 3,
    name: 'Dr. Aryan Malik',
    role: 'Chief Administrator',
    company: '',
    content: "I used to dread Monday mornings. Now I just open my dashboard and get to work. Algorist gets it",
    avatar: 'Dr.AM',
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
