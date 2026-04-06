import { useEffect, useRef } from 'react';
import { motion, useTransform, useSpring } from 'framer-motion';

const FRAME_COUNT = 180;

const currentFrame = (index) => 
  `/sequence/ezgif-frame-${index.toString().padStart(3, '0')}.png`;

const preloadImages = () => {
  for (let i = 1; i <= FRAME_COUNT; i++) {
    const img = new Image();
    img.src = currentFrame(i);
  }
};

export default function Phase1Harvest({ scrollYProgress }) {
  const canvasRef = useRef(null);
  
  // Smooth the scroll
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  // Map 0 -> 0.4 progress to frames 1 -> 180
  const frameIndex = useTransform(smoothProgress, [0, 0.4], [1, FRAME_COUNT]);
  
  // Map overall opacity of this phase (fades out completely by 45%)
  const phaseOpacity = useTransform(smoothProgress, [0.4, 0.45], [1, 0]);

  // Hero Title Map
  const heroOpacity = useTransform(smoothProgress, [0, 0.05], [1, 0]);
  const heroY = useTransform(smoothProgress, [0, 0.05], [0, -50]);

  // Text Beat Maps - Delayed to let Hero play first
  const beatAOpacity = useTransform(smoothProgress, [0.06, 0.10, 0.15, 0.2], [0, 1, 1, 0]);
  const beatBOpacity = useTransform(smoothProgress, [0.18, 0.23, 0.35, 0.4], [0, 1, 1, 0]);

  useEffect(() => {
    preloadImages();
    const canvas = canvasRef.current;
    
    // Create an array of image objects to avoid flickering
    const images = [];
    for (let i = 1; i <= FRAME_COUNT; i++) {
        const img = new Image();
        img.src = currentFrame(i);
        images.push(img);
    }
    
    const context = canvas.getContext('2d');
    
    // Ensure canvas stays sharp and full
    const resizeCanvas = () => {
       canvas.width = window.innerWidth;
       canvas.height = window.innerHeight;
    }
    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();

    let animationFrameId;

    const render = () => {
      const idx = Math.min(FRAME_COUNT - 1, Math.max(0, Math.floor(frameIndex.get()) - 1));
      
      if (images[idx] && images[idx].complete) {
        // Draw image covering the whole canvas, simulating object-fit cover
        const img = images[idx];
        const hRatio = canvas.width / img.width;
        const vRatio = canvas.height / img.height;
        const ratio = Math.max(hRatio, vRatio);
        const centerShift_x = (canvas.width - img.width * ratio) / 2;
        const centerShift_y = (canvas.height - img.height * ratio) / 2;  
        
        context.clearRect(0, 0, canvas.width, canvas.height);
        context.drawImage(
           img, 0, 0, img.width, img.height,
           centerShift_x, centerShift_y, img.width * ratio, img.height * ratio
        );
      }
      
      animationFrameId = requestAnimationFrame(render);
    };
    
    render();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      cancelAnimationFrame(animationFrameId);
    };
  }, [frameIndex]);

  return (
    <motion.div style={{ opacity: phaseOpacity, position: 'absolute', inset: 0, pointerEvents: 'none' }}>
      <canvas ref={canvasRef} style={{ display: 'block', width: '100%', height: '100%' }} />

      {/* OVERLAY TEXT */}
      <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 10 }}>
        
        {/* HERO TITLE */}
        <motion.div 
          style={{ opacity: heroOpacity, y: heroY, position: 'absolute', textAlign: 'center', width: '100%', padding: '2rem' }}
        >
          <h1 style={{ fontSize: '5vw', marginBottom: '1rem', color: '#110A00', letterSpacing: '-0.02em', textTransform: 'uppercase' }}>THE BIRYANI CHRONICLES</h1>
          <p className="subtitle" style={{ color: '#110A00', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', fontSize: '1.2rem' }}>The Ultimate Masterclass</p>
          <motion.div 
             animate={{ y: [0, 10, 0] }} 
             transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
             style={{ marginTop: '3rem', color: '#110A00', opacity: 0.6 }}
          >
            <span style={{ fontFamily: 'Inter, sans-serif', textTransform: 'uppercase', fontSize: '0.9rem', letterSpacing: '0.05em' }}>↓ Scroll to begin</span>
          </motion.div>
        </motion.div>

        {/* Beat A */}
        <motion.div 
          style={{ opacity: beatAOpacity, position: 'absolute', textAlign: 'center', maxWidth: '600px', padding: '2rem' }}
        >
          <h1 style={{ fontSize: '4rem', marginBottom: '1rem', color: '#110A00' }}>THE CANVAS</h1>
          <p className="subtitle" style={{ color: '#110A00' }}>Every legendary Biryani begins with a deliberate search for perfection.</p>
        </motion.div>

        {/* Beat B */}
        <motion.div 
          style={{ opacity: beatBOpacity, position: 'absolute', textAlign: 'center', maxWidth: '600px', padding: '2rem' }}
        >
          <h1 style={{ fontSize: '4rem', marginBottom: '1rem', color: '#110A00' }}>THE SOUL</h1>
          <p className="subtitle" style={{ color: '#110A00' }}>Layering the complex harmonies of cardamom, saffron, and crisp onions.</p>
        </motion.div>

      </div>
    </motion.div>
  );
}
