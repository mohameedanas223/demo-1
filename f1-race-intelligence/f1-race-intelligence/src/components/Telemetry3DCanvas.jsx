import React, { useEffect, useRef } from 'react';

const Telemetry3DCanvas = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let animationFrameId;
    let width = (canvas.width = canvas.parentElement.clientWidth);
    let height = (canvas.height = canvas.parentElement.clientHeight);

    let mouseX = 0;
    let mouseY = 0;
    let targetMouseX = 0;
    let targetMouseY = 0;

    const handleMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      targetMouseX = (e.clientX - rect.left - width / 2) * 0.4;
      targetMouseY = (e.clientY - rect.top - height / 2) * 0.4;
    };

    window.addEventListener('mousemove', handleMouseMove);

    const handleResize = () => {
      if (!canvas || !canvas.parentElement) return;
      width = canvas.width = canvas.parentElement.clientWidth;
      height = canvas.height = canvas.parentElement.clientHeight;
    };

    window.addEventListener('resize', handleResize);

    // 3D Particles
    const PARTICLE_COUNT = 90;
    const particles = [];

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      particles.push({
        x: (Math.random() - 0.5) * 1400,
        y: (Math.random() - 0.5) * 800,
        z: Math.random() * 1000 + 100,
        speed: Math.random() * 4 + 3,
        size: Math.random() * 2 + 1,
        color: Math.random() > 0.85 ? '#E10600' : Math.random() > 0.5 ? '#27F4D2' : '#ffffff',
      });
    }

    // Grid properties
    let gridOffsetZ = 0;

    const render = () => {
      mouseX += (targetMouseX - mouseX) * 0.05;
      mouseY += (targetMouseY - mouseY) * 0.05;

      ctx.fillStyle = 'rgba(5, 5, 5, 0.4)';
      ctx.fillRect(0, 0, width, height);

      const fov = 350;
      const cx = width / 2 + mouseX * 0.3;
      const cy = height / 2 + mouseY * 0.3;

      // 1. Draw 3D Telemetry Grid (Track plane)
      gridOffsetZ = (gridOffsetZ + 2.5) % 80;
      ctx.strokeStyle = 'rgba(225, 6, 0, 0.12)';
      ctx.lineWidth = 1;

      // Longitudinal lines
      for (let x = -800; x <= 800; x += 120) {
        ctx.beginPath();
        let started = false;
        for (let z = 120; z <= 1200; z += 100) {
          const scale = fov / z;
          const px = cx + x * scale;
          const py = cy + 260 * scale;

          if (!started) {
            ctx.moveTo(px, py);
            started = true;
          } else {
            ctx.lineTo(px, py);
          }
        }
        ctx.stroke();
      }

      // Transverse lines
      for (let z = 120 + gridOffsetZ; z <= 1200; z += 80) {
        const scale = fov / z;
        const leftX = cx + -800 * scale;
        const rightX = cx + 800 * scale;
        const py = cy + 260 * scale;

        ctx.strokeStyle = `rgba(225, 6, 0, ${Math.max(0, 0.25 - z / 1200)})`;
        ctx.beginPath();
        ctx.moveTo(leftX, py);
        ctx.lineTo(rightX, py);
        ctx.stroke();
      }

      // 2. Draw 3D Speed particles & telemetry packets
      for (let i = 0; i < PARTICLE_COUNT; i++) {
        const p = particles[i];
        p.z -= p.speed;

        if (p.z <= 20) {
          p.z = 1100;
          p.x = (Math.random() - 0.5) * 1400;
          p.y = (Math.random() - 0.5) * 800;
        }

        const scale = fov / p.z;
        const px = cx + p.x * scale;
        const py = cy + p.y * scale;

        if (px >= 0 && px <= width && py >= 0 && py <= height) {
          const pSize = Math.max(0.8, p.size * scale * 1.5);
          const alpha = Math.min(1, (1200 - p.z) / 900);

          // Draw trailing speed vector line
          const prevZ = p.z + p.speed * 4;
          const prevScale = fov / prevZ;
          const prevPx = cx + p.x * prevScale;
          const prevPy = cy + p.y * prevScale;

          ctx.strokeStyle = p.color;
          ctx.globalAlpha = alpha * 0.45;
          ctx.beginPath();
          ctx.moveTo(prevPx, prevPy);
          ctx.lineTo(px, py);
          ctx.stroke();

          // Particle point
          ctx.fillStyle = p.color;
          ctx.globalAlpha = alpha;
          ctx.beginPath();
          ctx.arc(px, py, pSize, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      ctx.globalAlpha = 1;
      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none opacity-80"
    />
  );
};

export default Telemetry3DCanvas;
