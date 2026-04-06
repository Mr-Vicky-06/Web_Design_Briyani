import { useState } from 'react';
import { motion, useTransform, useSpring } from 'framer-motion';

export default function Phase3Finale({ scrollYProgress }) {
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const phaseOpacity = useTransform(smoothProgress, [0.93, 0.98], [0, 1]);
  const yOffset = useTransform(smoothProgress, [0.93, 0.98], [100, 0]);

  const [pollVoted, setPollVoted] = useState(null);
  const [feedbackGiven, setFeedbackGiven] = useState(false);
  const [videoPlaying, setVideoPlaying] = useState(false);

  return (
    <motion.div 
      style={{ 
        opacity: phaseOpacity, 
        y: yOffset,
        position: 'absolute', 
        inset: 0, 
        zIndex: 50,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '2rem',
        background: '#FFB800'
      }}
    >
      <h2 style={{ fontSize: '4rem', marginBottom: '3rem', color: '#110A00', textAlign: 'center' }}>
        THE JOURNEY CONTINUES
      </h2>
      
      <div style={{ display: 'flex', gap: '4rem', alignItems: 'flex-start', maxWidth: '1200px', width: '100%' }}>
        {/* VIDEO SECTION */}
        <div style={{ flex: 1.2, display: 'flex', flexDirection: 'column' }}>
          <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem', color: '#110A00', fontFamily: 'Inter, sans-serif', fontWeight: 600 }}>Watch The Masterclass</h3>
          <div style={{ 
            position: 'relative', 
            paddingBottom: '56.25%', 
            height: 0, 
            borderRadius: '16px', 
            overflow: 'hidden',
            boxShadow: '0px 20px 40px rgba(17, 10, 0, 0.2)',
            background: '#000'
          }}>
            {!videoPlaying && (
              <div 
                className="play-overlay"
                onClick={() => setVideoPlaying(true)}
                style={{
                  position: 'absolute',
                  inset: 0,
                  zIndex: 20,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  background: 'linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.6))',
                  cursor: 'none'
                }}
              >
                <div style={{
                  width: '80px',
                  height: '80px',
                  borderRadius: '50%',
                  background: 'rgba(255, 184, 0, 0.9)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: '0 10px 30px rgba(255, 184, 0, 0.5)'
                }}>
                  <div style={{ width: 0, height: 0, borderTop: '15px solid transparent', borderBottom: '15px solid transparent', borderLeft: '25px solid #110A00', marginLeft: '5px' }}></div>
                </div>
              </div>
            )}
            
            <iframe 
              style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', pointerEvents: videoPlaying ? 'auto' : 'none' }}
              src={`https://www.youtube.com/embed/aleED1mc5kI?rel=0&showinfo=0${videoPlaying ? '&autoplay=1' : ''}`}
              title="YouTube video player" 
              frameBorder="0" 
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
              allowFullScreen>
            </iframe>
          </div>
        </div>

        {/* INTERACTIVE POLLS */}
        <div style={{ flex: 0.8, display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          
          {/* FEEDBACK */}
          <div style={{ 
            background: 'rgba(255, 255, 255, 0.2)', 
            backdropFilter: 'blur(10px)', 
            padding: '2.5rem', 
            borderRadius: '16px',
            border: '1px solid rgba(255, 255, 255, 0.4)',
            boxShadow: '0 8px 32px 0 rgba(17, 10, 0, 0.1)'
          }}>
            <h3 style={{ fontSize: '1.5rem', marginBottom: '1.5rem', color: '#110A00', fontFamily: 'Inter, sans-serif', fontWeight: 600 }}>Did you enjoy this story?</h3>
            {!feedbackGiven ? (
              <div style={{ display: 'flex', gap: '1rem' }}>
                <button onClick={() => setFeedbackGiven(true)} className="premium-btn" style={{ flex: 1 }}>Absolutely</button>
                <button onClick={() => setFeedbackGiven(true)} className="premium-btn" style={{ flex: 1, background: 'transparent', color: '#110A00', border: '2px solid #110A00' }}>It was okay</button>
              </div>
            ) : (
              <p style={{ fontSize: '1.2rem', color: '#110A00', fontStyle: 'italic', fontFamily: 'Inter, sans-serif' }}>Thank you for your feedback! It means the world.</p>
            )}
          </div>

          {/* NEXT RECIPE POLL */}
          <div style={{ 
            background: 'rgba(255, 255, 255, 0.2)', 
            backdropFilter: 'blur(10px)', 
            padding: '2.5rem', 
            borderRadius: '16px',
            border: '1px solid rgba(255, 255, 255, 0.4)',
            boxShadow: '0 8px 32px 0 rgba(17, 10, 0, 0.1)'
          }}>
            <h3 style={{ fontSize: '1.5rem', marginBottom: '1.5rem', color: '#110A00', fontFamily: 'Inter, sans-serif', fontWeight: 600 }}>Should we master Mutton Biryani next?</h3>
            {!pollVoted ? (
              <div style={{ display: 'flex', gap: '1rem' }}>
                <button onClick={() => setPollVoted('yes')} className="premium-btn" style={{ flex: 1 }}>YES</button>
                <button onClick={() => setPollVoted('no')} className="premium-btn" style={{ flex: 1, background: 'transparent', color: '#110A00', border: '2px solid #110A00' }}>NO</button>
              </div>
            ) : (
              <p style={{ fontSize: '1.2rem', color: '#110A00', fontStyle: 'italic', fontFamily: 'Inter, sans-serif', lineHeight: 1.6 }}>
                {pollVoted === 'yes' ? 'Get your spices ready! The Mutton Biryani Masterclass is coming.' : 'Heard loud and clear. We will explore other culinary legends next.'}
              </p>
            )}
          </div>

        </div>
      </div>
    </motion.div>
  );
}
