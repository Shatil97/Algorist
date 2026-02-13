import { motion } from 'framer-motion';

export default function AnimatedCard({ 
  children, 
  isInView = true, 
  index = 0, 
  className = '',
  hoverEffect = true 
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: 0.1 * index }}
      className={`group ${className}`}
    >
      <div className={`card h-full flex flex-col ${hoverEffect ? 'hover:border-primary/30 hover:bg-dark-700/30' : ''} transition-all duration-500`}>
        {children}
      </div>
    </motion.div>
  );
}
