import React, { useEffect, useRef } from 'react';
import { useCursor } from '../context/CursorContext';

export function CustomCursor() {
  const { cursorState } = useCursor();
  const dotRef = useRef(null);
  const ringRef = useRef(null);

  const targetPos = useRef({ x: -100, y: -100 });
  const currentPos = useRef({ x: -100, y: -100 });
  const animFrameId = useRef(null);

  useEffect(() => {
    const handleMouseMove = (e) => {
      targetPos.current = { x: e.clientX, y: e.clientY };

      // Instant 120 FPS position update on dot
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0px)`;
      }
    };

    window.addEventListener('mousemove', handleMouseMove);

    // RAF Lerp loop for ring trailing
    const render = () => {
      currentPos.current.x += (targetPos.current.x - currentPos.current.x) * 0.2;
      currentPos.current.y += (targetPos.current.y - currentPos.current.y) * 0.2;

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${currentPos.current.x}px, ${currentPos.current.y}px, 0px)`;
      }

      animFrameId.current = requestAnimationFrame(render);
    };

    animFrameId.current = requestAnimationFrame(render);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      if (animFrameId.current) cancelAnimationFrame(animFrameId.current);
    };
  }, []);

  const isHovered = cursorState.variant === 'hover';

  return (
    <>
      {/* Tiny Core Center Dot */}
      <div
        ref={dotRef}
        className="pointer-events-none fixed top-0 left-0 z-50 -ml-1 -mt-1 h-2 w-2 rounded-full bg-[#454545] transition-opacity duration-300 hidden md:block"
        style={{ opacity: isHovered ? 0 : 1 }}
      />

      {/* Smooth Trailing Follower Ring */}
      <div
        ref={ringRef}
        className={`pointer-events-none fixed top-0 left-0 z-50 hidden md:flex items-center justify-center rounded-full border transition-all duration-300 ease-out transform-gpu ${
          isHovered
            ? '-ml-8 -mt-8 h-16 w-16 bg-[#454545]/90 border-[#454545] text-white backdrop-blur-sm scale-110 shadow-lg'
            : '-ml-4 -mt-4 h-8 w-8 bg-[#454545]/10 border-[#454545]/40 text-transparent scale-100'
        }`}
      >
        {isHovered && (
          <span className="font-mono text-[9px] font-bold uppercase tracking-wider text-white select-none px-1 text-center leading-none">
            {cursorState.text}
          </span>
        )}
      </div>
    </>
  );
}
