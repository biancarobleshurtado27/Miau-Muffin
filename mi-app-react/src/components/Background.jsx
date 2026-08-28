import { useEffect, useState, useRef } from 'react';

/**
 * Background Component
 * Dynamic, cozy, interactive background with:
 * - Animated warm mesh gradient orbs (creams, soft roses, apricots)
 * - Floating cute elements (🐾, 🧁, ✨, 🌸, 💖) that drift continuously
 * - Gentle mouse parallax response that reacts smoothly to user cursor
 */
export default function Background() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const containerRef = useRef(null);

  useEffect(() => {
    let animationFrameId;
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;

    const handleMouseMove = (e) => {
      // Normalize mouse coordinates (-1 to 1)
      const { innerWidth, innerHeight } = window;
      targetX = (e.clientX / innerWidth - 0.5) * 2;
      targetY = (e.clientY / innerHeight - 0.5) * 2;
    };

    const smoothParallax = () => {
      // Linear interpolation for silky smooth easing
      currentX += (targetX - currentX) * 0.05;
      currentY += (targetY - currentY) * 0.05;

      setMousePos({
        x: parseFloat(currentX.toFixed(4)),
        y: parseFloat(currentY.toFixed(4))
      });

      animationFrameId = requestAnimationFrame(smoothParallax);
    };

    window.addEventListener('mousemove', handleMouseMove);
    animationFrameId = requestAnimationFrame(smoothParallax);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  // Floating particles configuration with random positions and animation delays
  const floatingElements = [
    { id: 1, icon: '🐾', size: '1.4rem', left: '8%', top: '15%', duration: '18s', delay: '0s', speed: 18, opacity: 0.28 },
    { id: 2, icon: '🧁', size: '1.5rem', left: '88%', top: '12%', duration: '22s', delay: '2s', speed: 22, opacity: 0.25 },
    { id: 3, icon: '✨', size: '1.2rem', left: '22%', top: '48%', duration: '16s', delay: '1s', speed: 15, opacity: 0.32 },
    { id: 4, icon: '🐾', size: '1.6rem', left: '78%', top: '45%', duration: '24s', delay: '4s', speed: 24, opacity: 0.24 },
    { id: 5, icon: '🌸', size: '1.3rem', left: '12%', top: '78%', duration: '20s', delay: '3s', speed: 19, opacity: 0.30 },
    { id: 6, icon: '💖', size: '1.1rem', left: '92%', top: '75%', duration: '17s', delay: '5s', speed: 16, opacity: 0.26 },
    { id: 7, icon: '☕', size: '1.3rem', left: '48%', top: '8%', duration: '25s', delay: '2.5s', speed: 20, opacity: 0.22 },
    { id: 8, icon: '🐾', size: '1.2rem', left: '35%', top: '88%', duration: '21s', delay: '1.5s', speed: 25, opacity: 0.25 },
    { id: 9, icon: '✨', size: '1.0rem', left: '62%', top: '68%', duration: '19s', delay: '3.8s', speed: 17, opacity: 0.35 },
    { id: 10, icon: '🐾', size: '1.3rem', left: '5%', top: '42%', duration: '23s', delay: '6s', speed: 21, opacity: 0.22 },
    { id: 11, icon: '🧁', size: '1.1rem', left: '68%', top: '25%', duration: '20s', delay: '4.5s', speed: 18, opacity: 0.24 },
    { id: 12, icon: '🌸', size: '1.2rem', left: '52%', top: '92%', duration: '26s', delay: '7s', speed: 23, opacity: 0.26 }
  ];

  return (
    <div className="dynamic-background" ref={containerRef} aria-hidden="true">
      {/* Soft Animated Ambient Color Orbs */}
      <div 
        className="ambient-orb orb-rose"
        style={{
          transform: `translate(${mousePos.x * 25}px, ${mousePos.y * 25}px)`
        }}
      />
      <div 
        className="ambient-orb orb-apricot"
        style={{
          transform: `translate(${mousePos.x * -35}px, ${mousePos.y * -35}px)`
        }}
      />
      <div 
        className="ambient-orb orb-vanilla"
        style={{
          transform: `translate(${mousePos.x * 20}px, ${mousePos.y * -20}px)`
        }}
      />
      <div 
        className="ambient-orb orb-matcha"
        style={{
          transform: `translate(${mousePos.x * -18}px, ${mousePos.y * 18}px)`
        }}
      />

      {/* Floating Interactive Elements */}
      {floatingElements.map((elem) => {
        // Individual parallax depth multiplier
        const depthX = mousePos.x * (elem.speed * 0.9);
        const depthY = mousePos.y * (elem.speed * 0.9);

        return (
          <div
            key={elem.id}
            className="floating-crumb"
            style={{
              left: elem.left,
              top: elem.top,
              fontSize: elem.size,
              opacity: elem.opacity,
              animationDuration: elem.duration,
              animationDelay: elem.delay,
              transform: `translate3d(${depthX}px, ${depthY}px, 0)`
            }}
          >
            {elem.icon}
          </div>
        );
      })}

      <style>{`
        .dynamic-background {
          position: fixed;
          top: 0;
          left: 0;
          width: 100vw;
          height: 100vh;
          overflow: hidden;
          z-index: 0;
          pointer-events: none;
          background-color: var(--bg-surface);
        }

        /* Ambient Glow Orbs */
        .ambient-orb {
          position: absolute;
          border-radius: 50%;
          filter: blur(80px);
          opacity: 0.55;
          pointer-events: none;
          transition: transform 0.2s cubic-bezier(0.25, 1, 0.5, 1);
          will-change: transform;
        }

        .orb-rose {
          width: 550px;
          height: 550px;
          top: -10%;
          left: -8%;
          background: radial-gradient(circle, rgba(244, 151, 142, 0.45) 0%, rgba(254, 180, 166, 0.15) 70%, transparent 100%);
          animation: pulseOrb 12s ease-in-out infinite alternate;
        }

        .orb-apricot {
          width: 580px;
          height: 580px;
          bottom: -15%;
          right: -10%;
          background: radial-gradient(circle, rgba(251, 196, 171, 0.48) 0%, rgba(216, 165, 141, 0.15) 70%, transparent 100%);
          animation: pulseOrb 15s ease-in-out infinite alternate-reverse;
        }

        .orb-vanilla {
          width: 480px;
          height: 480px;
          top: 40%;
          left: 35%;
          background: radial-gradient(circle, rgba(254, 250, 224, 0.9) 0%, rgba(255, 235, 185, 0.3) 70%, transparent 100%);
          animation: pulseOrb 18s ease-in-out infinite alternate;
        }

        .orb-matcha {
          width: 420px;
          height: 420px;
          bottom: 25%;
          left: -5%;
          background: radial-gradient(circle, rgba(168, 177, 140, 0.22) 0%, transparent 75%);
          animation: pulseOrb 14s ease-in-out infinite alternate;
        }

        /* Floating particles */
        .floating-crumb {
          position: absolute;
          user-select: none;
          pointer-events: none;
          will-change: transform;
          animation-name: gentleDrift;
          animation-timing-function: ease-in-out;
          animation-iteration-count: infinite;
          filter: drop-shadow(0 4px 6px rgba(244, 151, 142, 0.15));
        }

        @keyframes gentleDrift {
          0% {
            margin-top: 0px;
            margin-left: 0px;
            transform: rotate(0deg) scale(1);
          }
          33% {
            margin-top: -24px;
            margin-left: 14px;
            transform: rotate(12deg) scale(1.08);
          }
          66% {
            margin-top: -8px;
            margin-left: -16px;
            transform: rotate(-8deg) scale(0.95);
          }
          100% {
            margin-top: 0px;
            margin-left: 0px;
            transform: rotate(0deg) scale(1);
          }
        }

        @keyframes pulseOrb {
          0% {
            transform: scale(0.92);
            opacity: 0.45;
          }
          100% {
            transform: scale(1.1);
            opacity: 0.65;
          }
        }
      `}</style>
    </div>
  );
}
