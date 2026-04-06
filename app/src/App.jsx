import { useRef } from 'react';
import { useScroll } from 'framer-motion';
import Phase1Harvest from './components/Phase1Harvest';
import Phase2Recipe from './components/Phase2Recipe';
import Phase3Finale from './components/Phase3Finale';
import CustomCursor from './components/CustomCursor';

function App() {
  const containerRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  return (
    <>
    <CustomCursor />
    <div ref={containerRef} style={{ height: '700vh', position: 'relative' }}>
      <div style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', overflow: 'hidden' }}>
        <Phase1Harvest scrollYProgress={scrollYProgress} />
        <Phase2Recipe scrollYProgress={scrollYProgress} />
        <Phase3Finale scrollYProgress={scrollYProgress} />
      </div>
    </div>
    </>
  )
}


export default App;
