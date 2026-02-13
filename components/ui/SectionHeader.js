import { motion } from 'framer-motion';

export default function SectionHeader({ 
  tag, 
  title, 
  subtitle, 
  isInView = true,
  className = '' 
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6 }}
      className={`text-center mb-10 sm:mb-16 ${className}`}
    >
      {tag && (
        <span className="section-tag">
          ★ {tag}
        </span>
      )}
      <h2 className="section-title text-white mt-4 mb-4 sm:mb-6">
        {title}
      </h2>
      {subtitle && (
        <p className="section-subtitle mx-auto px-4">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
