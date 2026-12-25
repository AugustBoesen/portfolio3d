/* eslint-disable react-hooks/set-state-in-effect */
'use client';
import { useEffect, useRef, useState } from 'react';

interface Particle {
  x: number;
  y: number;
  speed: number;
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
  const offset = useRef({ x: 0, y: 0 });
  const targetOffset = useRef({ x: 0, y: 0 });
  const rafRef = useRef<number | null>(null);
  const particlesRef = useRef<Particle[]>([]);
  const particleElements = useRef<(HTMLDivElement | null)[]>([]);

  const [particles, setParticles] = useState<Particle[]>([]);

  useEffect(() => {
    const created = Array.from({ length: NUM_PARTICLES }, () => {
      const direction: Particle['direction'] =
        Math.random() < 0.5 ? 'horizontal' : 'vertical';
      const baseSpeed = 0.01 + Math.random() * 0.2;

      return {
        x: Math.random() * 100,
        y: Math.random() * 100,
        speed: baseSpeed,
        width: 20 + Math.random() * 60,
        height: 10 + Math.random() * 30,
        color: `hsla(${Math.random() * 360}, 20%, 15%, 1)`,
        direction,
      };
    });

    particlesRef.current = created;
    setParticles(created.map((particle) => ({ ...particle })));
  }, []);

  useEffect(() => {
    targetOffset.current = { x: 0, y: 0 };

    const timeout = setTimeout(() => {
      if (navTarget === 1) targetOffset.current = { x: WORLD_SHIFT, y: 0 };
      if (navTarget === 2) targetOffset.current = { x: 0, y: WORLD_SHIFT };
      if (navTarget === 3) targetOffset.current = { x: -WORLD_SHIFT, y: 0 };
    }, 250);

    return () => clearTimeout(timeout);
  }, [navTarget]);

  useEffect(() => {
    let last = performance.now();

    const animate = (time: number) => {
      const delta = time - last;
      last = time;

      offset.current.x +=
        (targetOffset.current.x - offset.current.x) * EASE;
      offset.current.y +=
        (targetOffset.current.y - offset.current.y) * EASE;

      particlesRef.current.forEach((particle, index) => {
        if (particle.direction === 'horizontal') {
          particle.x += particle.speed * delta * 0.01;
          if (particle.x > 100) particle.x = -10;
        } else {
          particle.y += particle.speed * delta * 0.01;
          if (particle.y > 100) particle.y = -10;
        }

        const element = particleElements.current[index];
        if (element) {
          element.style.left = `${particle.x + offset.current.x}%`;
          element.style.top = `${particle.y + offset.current.y}%`;
        }
      });

      rafRef.current = requestAnimationFrame(animate);
    };

    rafRef.current = requestAnimationFrame(animate);

    return () => {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, []);

  return (
    <div className='absolute inset-0 overflow-hidden pointer-events-none'>
      {particles.map((particle, index) => (
        <div
          key={index}
          ref={(element) => {
            particleElements.current[index] = element;
          }}
          style={{
            position: 'absolute',
            left: `${particle.x}%`,
            top: `${particle.y}%`,
            width: particle.width,
            height: particle.height,
            backgroundColor: particle.color,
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
