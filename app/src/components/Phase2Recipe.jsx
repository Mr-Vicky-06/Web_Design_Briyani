import { motion, useTransform, useSpring } from 'framer-motion';

const steps = [
  {
    id: 1,
    title: "STEP 01. THE INFUSION.",
    subtitle: "Massaging the chicken with thick yogurt, chili powder, ginger-garlic paste, and crushed mint.",
    img: "/steps/biryani_step1_marinade_1775130997529.png",
    range: [0.45, 0.55]
  },
  {
    id: 2,
    title: "STEP 02. THE CRISP.",
    subtitle: "Slicing red onions thin and frying them until they reach a deep, caramelized amber crunch.",
    img: "/steps/biryani_step2_onions_1775131047119.png",
    range: [0.55, 0.65]
  },
  {
    id: 3,
    title: "STEP 03. THE FRAGRANCE.",
    subtitle: "Boiling aged Basmati with star anise, cloves, and cinnamon until precisely 70% cooked.",
    img: "/steps/biryani_step3_rice_1775131070489.png",
    range: [0.65, 0.75]
  },
  {
    id: 4,
    title: "STEP 04. THE DUM.",
    subtitle: "Forging the layers of meat, rice, mint, and saffron milk. Sealing the pot to trap the magic.",
    img: "/steps/biryani_step4_dum_1775131109270.png",
    range: [0.75, 0.85]
  },
  {
    id: 5,
    title: "THE MASTERPIECE.",
    subtitle: "Fragrant, tender, and intensely flavorful. The wait is over.",
    img: "/steps/biryani_step5_reveal_1775131182265.png",
    range: [0.85, 0.95]
  }
];

function StepNode({ step, smoothProgress }) {
  // Fade in during the first 2% of the range, fade out during the last 2% of the range
  const start = step.range[0];
  const end = step.range[1];
  const fadeDur = 0.02;
  
  const opacity = useTransform(
    smoothProgress, 
    [start - fadeDur, start, end - fadeDur, end], 
    [0, 1, 1, 0]
  );
  
  const yOffset = useTransform(
     smoothProgress,
     [start - fadeDur, start, end],
     [50, 0, -50]
  );

  return (
    <motion.div 
      style={{ 
        opacity, 
        y: yOffset,
        position: 'absolute', 
        inset: 0, 
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '5%',
        flexDirection: 'row',
        gap: '4rem'
      }}
    >
      <div style={{ flex: 1, maxWidth: '500px' }}>
         <h2 style={{ fontSize: '3rem', marginBottom: '1.5rem', color: '#110A00' }}>{step.title}</h2>
         <p className="subtitle" style={{ fontSize: '1.5rem' }}>{step.subtitle}</p>
      </div>
      
      <div style={{ flex: 1, display: 'flex', justifyContent: 'center' }}>
         <img 
           src={step.img} 
           alt={step.title} 
           style={{
             maxHeight: '80vh',
             maxWidth: '100%',
             objectFit: 'contain',
             filter: 'drop-shadow(0px 30px 40px rgba(17, 10, 0, 0.2))'
           }} 
         />
      </div>
    </motion.div>
  );
}

export default function Phase2Recipe({ scrollYProgress }) {
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  // Phase 2 fades in around 45%
  const phaseOpacity = useTransform(smoothProgress, [0.4, 0.45], [0, 1]);

  return (
    <motion.div style={{ opacity: phaseOpacity, position: 'absolute', inset: 0 }}>
       {/* Background is handled globally by CSS, but we can enforce it here too */}
       <div style={{ width: '100%', height: '100%', background: '#FFB800' }}>
         {steps.map(step => (
           <StepNode key={step.id} step={step} smoothProgress={smoothProgress} />
         ))}
       </div>
    </motion.div>
  );
}
