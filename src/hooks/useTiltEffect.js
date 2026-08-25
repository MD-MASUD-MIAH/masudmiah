import { useState, useEffect, useRef } from 'react';

/**
 * Optimized Hook for Floating Parallax & Mouse Drift Effect
 * @param {number} intensity - Tilt multiplier factor
 */
export function useTiltEffect(intensity = 1.0) {
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });
  const targetTilt = useRef({ rotateX: 0, rotateY: 0 });
  const currentTilt = useRef({ rotateX: 0, rotateY: 0 });

  useEffect(() => {
    let animationFrameId;

    const handleMouseMove = (e) => {
      const { innerWidth, innerHeight } = window;
      const normalizedX = (e.clientX / innerWidth) * 2 - 1;
      const normalizedY = (e.clientY / innerHeight) * 2 - 1;

      targetTilt.current = {
        rotateY: normalizedX * 8 * intensity,
        rotateX: -normalizedY * 8 * intensity,
      };
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    // Smooth RAF Lerp loop for buttery smooth 60-120fps motion
    const update = () => {
      currentTilt.current.rotateX += (targetTilt.current.rotateX - currentTilt.current.rotateX) * 0.1;
      currentTilt.current.rotateY += (targetTilt.current.rotateY - currentTilt.current.rotateY) * 0.1;

      setTilt({
        rotateX: Math.round(currentTilt.current.rotateX * 100) / 100,
        rotateY: Math.round(currentTilt.current.rotateY * 100) / 100,
      });

      animationFrameId = requestAnimationFrame(update);
    };

    animationFrameId = requestAnimationFrame(update);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, [intensity]);

  return { tilt };
}
