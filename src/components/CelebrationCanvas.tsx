import React, { useEffect, useRef } from 'react';
import { SnowflakeParticle, BalloonParticle } from '../types';

interface CelebrationCanvasProps {
  snowflakesActiveUntil: number;
  balloonsActiveUntil: number;
}

const BALLOON_PALETTE = [
  { h: 345, s: 60, l: 45 }, // Executive Burgundy
  { h: 220, s: 45, l: 50 }, // Steel Indigo
  { h: 140, s: 25, l: 42 }, // Forest Sage
  { h: 35, s: 60, l: 48 },  // Vintage Amber
  { h: 275, s: 35, l: 45 }, // Royal Plum
  { h: 210, s: 20, l: 40 }, // Charcoal Slate
];

export default function CelebrationCanvas({
  snowflakesActiveUntil,
  balloonsActiveUntil,
}: CelebrationCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  
  // Keep arrays of active particles inside refs for high performance 60fps animations without React re-render overhead
  const snowflakesRef = useRef<SnowflakeParticle[]>([]);
  const balloonsRef = useRef<BalloonParticle[]>([]);
  
  // Timing refs for throttling particle generation
  const lastSnowflakeSpawnRef = useRef<number>(0);
  const lastBalloonSpawnRef = useRef<number>(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Handle responsive sizing
    const handleResize = () => {
      const parent = canvas.parentElement;
      if (parent) {
        canvas.width = parent.clientWidth;
        canvas.height = parent.clientHeight;
      } else {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
      }
    };

    handleResize();

    // ResizeObserver to correctly handle resizing
    const resizeObserver = new ResizeObserver(() => {
      handleResize();
    });
    if (canvas.parentElement) {
      resizeObserver.observe(canvas.parentElement);
    }
    window.addEventListener('resize', handleResize);

    // Animation frames loop
    let animationId: number;
    
    const animate = (timestamp: number) => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const now = Date.now();

      // --- SPAWNING LOGIC ---
      
      // 1. Snowflakes (Spawn every ~80ms if active)
      if (now < snowflakesActiveUntil) {
        if (now - lastSnowflakeSpawnRef.current > 80) {
          // Generate 1-2 snowflakes
          const count = Math.random() > 0.5 ? 2 : 1;
          for (let i = 0; i < count; i++) {
            const radius = 3.5 + Math.random() * 4.5; // Medium size: ~3.5px to 8px radius
            snowflakesRef.current.push({
              id: Math.random().toString(36).substring(2),
              x: Math.random() * canvas.width,
              y: -radius - Math.random() * 20,
              radius,
              speedY: 1.2 + Math.random() * 1.6, // Steady fall
              speedX: (Math.random() - 0.5) * 0.8, // Subtle horizontal drift
              opacity: 0.4 + Math.random() * 0.5,
              rotation: Math.random() * Math.PI * 2,
              rotationSpeed: (Math.random() - 0.5) * 0.02,
              scale: 0.8 + Math.random() * 0.4,
            });
          }
          lastSnowflakeSpawnRef.current = now;
        }
      }

      // 2. Balloons (Spawn every ~250ms if active to keep screen clean and elegant)
      if (now < balloonsActiveUntil) {
        if (now - lastBalloonSpawnRef.current > 220) {
          const paletteIndex = Math.floor(Math.random() * BALLOON_PALETTE.length);
          const baseColor = BALLOON_PALETTE[paletteIndex];
          
          // Width & height values that represent realistic medium sized balloons
          const width = 24 + Math.random() * 8; // 24px - 32px
          const height = width * (1.2 + Math.random() * 0.15); // Slightly taller than wide
          
          balloonsRef.current.push({
            id: Math.random().toString(36).substring(2),
            x: Math.random() * canvas.width,
            y: canvas.height + height + 20,
            width,
            height,
            speedY: -(1.5 + Math.random() * 1.2), // Float up
            speedX: (Math.random() - 0.5) * 0.4, // Gentle wind drift
            swaySpeed: 0.015 + Math.random() * 0.02,
            swayAmplitude: 12 + Math.random() * 16,
            swayTime: Math.random() * 100,
            color: `hsl(${baseColor.h}, ${baseColor.s}%, ${baseColor.l}%)`,
            opacity: 0.85 + Math.random() * 0.15,
            stringLength: 50 + Math.random() * 30, // Beautiful dangling string
            stringWaveSpeed: 1.5 + Math.random() * 1.0,
          });
          lastBalloonSpawnRef.current = now;
        }
      }

      // --- ANIMATION & RENDERING LOGIC ---

      // 1. Render Snowflakes
      snowflakesRef.current = snowflakesRef.current.filter((flake) => {
        // Update physics
        flake.y += flake.speedY;
        flake.x += flake.speedX;
        flake.rotation += flake.rotationSpeed;
        
        // Add a gentle side-to-side sine weave to simulate air resistance
        flake.x += Math.sin(flake.y * 0.01 + flake.radius) * 0.15;

        // Draw Snowflake
        ctx.save();
        ctx.translate(flake.x, flake.y);
        ctx.rotate(flake.rotation);
        
        // Crystalline white-blue tone
        ctx.strokeStyle = `rgba(224, 242, 254, ${flake.opacity})`;
        ctx.lineWidth = flake.radius * 0.18;
        ctx.lineCap = 'round';
        
        // 6-arm symmetry structure
        for (let i = 0; i < 6; i++) {
          ctx.rotate(Math.PI / 3);
          
          // Central main spear
          ctx.beginPath();
          ctx.moveTo(0, 0);
          ctx.lineTo(0, -flake.radius);
          ctx.stroke();
          
          // Secondary decorative branches
          ctx.beginPath();
          ctx.moveTo(0, -flake.radius * 0.4);
          ctx.lineTo(-flake.radius * 0.28, -flake.radius * 0.55);
          ctx.moveTo(0, -flake.radius * 0.4);
          ctx.lineTo(flake.radius * 0.28, -flake.radius * 0.55);
          
          ctx.moveTo(0, -flake.radius * 0.75);
          ctx.lineTo(-flake.radius * 0.18, -flake.radius * 0.85);
          ctx.moveTo(0, -flake.radius * 0.75);
          ctx.lineTo(flake.radius * 0.18, -flake.radius * 0.85);
          ctx.stroke();
        }
        ctx.restore();

        // Keep flake if it has not drifted off-screen
        return flake.y < canvas.height + flake.radius * 2 && flake.x > -flake.radius * 2 && flake.x < canvas.width + flake.radius * 2;
      });

      // 2. Render Balloons
      balloonsRef.current = balloonsRef.current.filter((balloon) => {
        // Update physics
        balloon.y += balloon.speedY;
        balloon.x += balloon.speedX;
        balloon.swayTime += balloon.swaySpeed;

        const currentSway = Math.sin(balloon.swayTime) * balloon.swayAmplitude;
        const drawX = balloon.x + currentSway;
        const drawY = balloon.y;

        ctx.save();
        ctx.translate(drawX, drawY);

        const radiusX = balloon.width / 2;
        const radiusY = balloon.height / 2;

        // Draw dangling wave string first (so it layered nicely behind the knot/balloon)
        ctx.beginPath();
        ctx.moveTo(0, radiusY + 4);
        
        const waveAmp = 5;
        const waveFreq = 0.08;
        for (let sy = radiusY + 4; sy < radiusY + 4 + balloon.stringLength; sy += 3) {
          const sx = Math.sin(sy * waveFreq + balloon.swayTime * balloon.stringWaveSpeed) * waveAmp;
          ctx.lineTo(sx, sy);
        }
        ctx.strokeStyle = `rgba(148, 163, 184, ${balloon.opacity * 0.55})`;
        ctx.lineWidth = 1.2;
        ctx.stroke();

        // Draw balloon body with elegant 3D radial gradient shading
        ctx.beginPath();
        const gradient = ctx.createRadialGradient(
          -radiusX * 0.28, -radiusY * 0.28, radiusX * 0.05,
          0, 0, radiusY
        );

        // Extract HSL params to dynamically darken for shadow
        // e.g. "hsl(220, 45%, 50%)" -> extract for gradient highlights
        const match = balloon.color.match(/hsl\((\d+),\s*(\d+)%,\s*(\d+)%\)/);
        if (match) {
          const h = parseInt(match[1]);
          const s = parseInt(match[2]);
          const l = parseInt(match[3]);
          
          gradient.addColorStop(0, `hsla(${h}, ${s}%, ${Math.min(l + 25, 100)}%, ${balloon.opacity})`);
          gradient.addColorStop(0.35, `hsla(${h}, ${s}%, ${l}%, ${balloon.opacity})`);
          gradient.addColorStop(1, `hsla(${h}, ${s}%, ${Math.max(l - 18, 0)}%, ${balloon.opacity})`);
        } else {
          gradient.addColorStop(0, '#ffffff');
          gradient.addColorStop(0.4, balloon.color);
          gradient.addColorStop(1, '#000000');
        }

        ctx.fillStyle = gradient;
        ctx.ellipse(0, 0, radiusX, radiusY, 0, 0, Math.PI * 2);
        ctx.fill();

        // Elegant light glare reflection vector (semi-translucent white curve)
        ctx.beginPath();
        ctx.ellipse(-radiusX * 0.35, -radiusY * 0.35, radiusX * 0.2, radiusY * 0.15, -Math.PI / 6, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${0.45 * balloon.opacity})`;
        ctx.fill();

        // Draw the visual tie-knot at the bottom
        ctx.beginPath();
        ctx.moveTo(0, radiusY - 1);
        ctx.lineTo(-4, radiusY + 5);
        ctx.lineTo(4, radiusY + 5);
        ctx.closePath();
        
        if (match) {
          const h = parseInt(match[1]);
          const s = parseInt(match[2]);
          const l = parseInt(match[3]);
          ctx.fillStyle = `hsla(${h}, ${s}%, ${Math.max(l - 12, 0)}%, ${balloon.opacity})`;
        } else {
          ctx.fillStyle = balloon.color;
        }
        ctx.fill();

        ctx.restore();

        // Keep balloon if it is still within range
        return (
          balloon.y > -balloon.height - balloon.stringLength - 50 &&
          balloon.x > -balloon.width * 2 &&
          balloon.x < canvas.width + balloon.width * 2
        );
      });

      // Continue animation loop
      animationId = requestAnimationFrame(animate);
    };

    animationId = requestAnimationFrame(animate);

    // Cleanups
    return () => {
      cancelAnimationFrame(animationId);
      resizeObserver.disconnect();
      window.removeEventListener('resize', handleResize);
    };
  }, [snowflakesActiveUntil, balloonsActiveUntil]);

  return (
    <canvas
      id="celebration-canvas"
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none z-10"
      style={{ mixBlendMode: 'screen' }}
    />
  );
}
