import { useRef } from 'react';
import { useInView } from 'framer-motion';

export default function Section({ 
  id, 
  children, 
  className = '', 
  bgColor = 'bg-dark-900' 
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id={id} className={`section-wrapper ${bgColor} ${className}`} ref={ref}>
      <div className="section-container">
        {typeof children === 'function' ? children({ isInView, ref }) : children}
      </div>
    </section>
  );
}
