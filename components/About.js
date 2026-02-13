import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

const stats = [
  { number: '150+', label: 'Projects Completed' },
  { number: '80+', label: 'Clients Served' },
  { number: '12+', label: 'Years Experience' },
  { number: '99%', label: 'Client Satisfaction' },
];

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: 'easeOut' },
    },
  };

  return (
    <section id="about" className="section-wrapper bg-dark-900" ref={ref}>
      <div className="section-container">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="text-center mb-10 sm:mb-16"
        >
          <motion.h2
            variants={itemVariants}
            className="section-title text-white mb-4 sm:mb-6"
          >
            About Us
          </motion.h2>
          <motion.div
            variants={itemVariants}
            className="max-w-4xl mx-auto space-y-3 sm:space-y-4 px-2"
          >
            <p className="text-body-lg">
              Algorist is a digital agency focused on designing thoughtful experiences, building reliable platforms, and automating systems that help people and organizations grow.
            </p>
            <p className="text-body-lg">
              We work with individuals, startups, and businesses to transform ideas into modern digital products that are not only beautiful — but functional and scalable.
            </p>
          </motion.div>
        </motion.div>

        {/* Stats Grid */}
        {/* 
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              variants={itemVariants}
              custom={index}
              className="card text-center group card-hover"
            >
              <motion.div
                initial={{ scale: 0.5, opacity: 0 }}
                animate={isInView ? { scale: 1, opacity: 1 } : {}}
                transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-2 group-hover:text-primary transition-colors duration-300"
              >
                {stat.number}
              </motion.div>
              <p className="text-gray-400 text-xs sm:text-sm">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>
        
        */}
      </div>
    </section>
  );
}
