/* eslint-disable react-hooks/set-state-in-effect */
'use client';
import { useEffect, useRef, useState } from 'react';

interface Particle {
  x: number;
  y: number;
  speed: number;
  baseSpeed: number;
  width: number;
  height: number;
  color: string;
  direction: 'horizontal' | 'vertical';
}

type NavTarget = 'index' | 1 | 2 | 3;

interface BackgroundVisualProps {
  navTarget: NavTarget;
}

const NUM_PARTICLES = 20;
const WORLD_SHIFT = 20;
const EASE = 0.05;

const BackgroundVisual: React.FC<BackgroundVisualProps> = ({ navTarget }) => {
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const targetOffset = useRef({ x: 0, y: 0 });
  const rafRef = useRef<number | null>(null);

  /* ---------- INIT ---------- */
  // Initialize empty on server and populate on client to avoid
  // SSR ↔ client hydration mismatches caused by Math.random()/Date, etc.
  const [particles, setParticles] = useState<Particle[]>([]);

  useEffect(() => {
    const created = Array.from({ length: NUM_PARTICLES }).map(() => {
      const direction: Particle['direction'] =
        Math.random() < 0.5 ? 'horizontal' : 'vertical';

      const baseSpeed = 0.01 + Math.random() * 0.2;

      return {
        x: Math.random() * 100,
        y: Math.random() * 100,
        speed: baseSpeed,
        baseSpeed,
        width: 20 + Math.random() * 60,
        height: 10 + Math.random() * 30,
        color: `hsla(${Math.random() * 360}, 20%, 15%, 1)`,
        direction,
      } as Particle;
    });

    setParticles(created);
    // we only want to create particles once on mount
  }, []);

  /* ---------- NAVIGATION ---------- */
  useEffect(() => {
    // Always return to index first
    targetOffset.current = { x: 0, y: 0 };

    const timeout = setTimeout(() => {
      if (navTarget === 1) targetOffset.current = { x: WORLD_SHIFT, y: 0 };
      if (navTarget === 2) targetOffset.current = { x: 0, y: WORLD_SHIFT };
      if (navTarget === 3) targetOffset.current = { x: -WORLD_SHIFT, y: 0 };
    }, 250);

    return () => clearTimeout(timeout);
  }, [navTarget]);

  /* ---------- ANIMATION LOOP ---------- */
  useEffect(() => {
    let last = performance.now();

    const animate = (time: number) => {
      const delta = time - last;
      last = time;

      // Ease offset (STATE, not ref)
      setOffset((prev) => ({
        x: prev.x + (targetOffset.current.x - prev.x) * EASE,
        y: prev.y + (targetOffset.current.y - prev.y) * EASE,
      }));

      setParticles((prev) =>
        prev.map((p) => {
          let x = p.x;
          let y = p.y;

          if (p.direction === 'horizontal') {
            x += p.speed * delta * 0.01;
            if (x > 100) x = -10;
          } else {
            y += p.speed * delta * 0.01;
            if (y > 100) y = -10;
          }

          return { ...p, x, y };
        })
      );

      rafRef.current = requestAnimationFrame(animate);
    };

    rafRef.current = requestAnimationFrame(animate);

    return () => {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, []);

  /* ---------- RENDER ---------- */
  return (
    <div className='absolute inset-0 overflow-hidden pointer-events-none'>
      {particles.map((p, i) => (
        <div
          key={i}
          style={{
            position: 'absolute',
            left: `${p.x + offset.x}%`,
            top: `${p.y + offset.y}%`,
            width: p.width,
            height: p.height,
            backgroundColor: p.color,
            borderRadius: '4px',
            transform: 'translate(-50%, -50%)',
            willChange: 'transform',
          }}
        />
      ))}
    </div>
  );
};

export default BackgroundVisual;
