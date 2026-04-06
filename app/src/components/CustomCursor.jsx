import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export default function CustomCursor() {
  const [mousePosition, setMousePosition] = useState({ x: -100, y: -100 });
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    const updateMousePosition = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    const handleMouseOver = (e) => {
      const isHoverable = 
        e.target.closest('button') || 
        e.target.closest('.premium-btn') || 
        e.target.closest('a') ||
        e.target.closest('h1') ||
        e.target.closest('h2') ||
        e.target.closest('img') ||
        e.target.closest('.play-overlay');

      if (isHoverable) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    window.addEventListener('mousemove', updateMousePosition);
    window.addEventListener('mouseover', handleMouseOver);

    return () => {
      window.removeEventListener('mousemove', updateMousePosition);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, []);

  const variants = {
    default: {
      width: 16,
      height: 16,
      backgroundColor: '#110A00',
      border: '2px solid transparent'
    },
    hover: {
      width: 64,
      height: 64,
      backgroundColor: 'transparent',
      border: '2px solid #110A00'
    }
  };

  return (
    <motion.div
      style={{
        position: 'fixed',
        left: mousePosition.x,
        top: mousePosition.y,
        x: "-50%",
        y: "-50%",
        pointerEvents: 'none',
        borderRadius: '50%',
        zIndex: 99999,
      }}
      variants={variants}
      animate={isHovering ? "hover" : "default"}
      transition={{ type: 'spring', stiffness: 500, damping: 28, mass: 0.5 }}
    />
  );
}
