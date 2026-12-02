import { useEffect, useRef } from 'react';

export default function AIAmbient() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const context = canvas.getContext('2d');
    if (!context) return undefined;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let width = 0;
    let height = 0;
    let animationFrame = 0;
    let rotation = 0;
    let particles = [];

    const createParticles = () => {
      const count = Math.min(64, Math.max(28, Math.floor((width * height) / 22000)));
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.22,
        vy: (Math.random() - 0.5) * 0.22,
        radius: Math.random() * 1.4 + 0.45,
      }));
    };

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      createParticles();
    };

    const projectPoint = (latitude, longitude, radius, centerX, centerY) => {
      const lat = (latitude * Math.PI) / 180;
      const lon = (longitude * Math.PI) / 180 + rotation;
      const x = Math.cos(lat) * Math.sin(lon);
      const y = Math.sin(lat);
      const z = Math.cos(lat) * Math.cos(lon);
      const tilt = -0.28;
      const rotatedY = y * Math.cos(tilt) - z * Math.sin(tilt);
      const rotatedZ = y * Math.sin(tilt) + z * Math.cos(tilt);
      const depth = -x * Math.sin(rotation * 0.38) + rotatedZ * Math.cos(rotation * 0.38);
      const rotatedX = x * Math.cos(rotation * 0.38) + rotatedZ * Math.sin(rotation * 0.38);

      return {
        x: centerX + rotatedX * radius,
        y: centerY + rotatedY * radius,
        depth,
      };
    };

    const drawGlobe = () => {
      const centerX = width * (width < 700 ? 0.74 : 0.69);
      const centerY = height * 0.55;
      const radius = Math.min(width * (width < 700 ? 0.42 : 0.27), height * 0.43, 350);
      const latitudes = [];

      for (let latitude = -75; latitude <= 75; latitude += 15) {
        const row = [];
        for (let longitude = 0; longitude <= 360; longitude += 12) {
          row.push(projectPoint(latitude, longitude, radius, centerX, centerY));
        }
        latitudes.push(row);
      }

      context.save();
      context.lineWidth = width < 700 ? 0.65 : 0.85;

      const drawSegment = (start, end) => {
        const depth = (start.depth + end.depth) / 2;
        const alpha = 0.055 + Math.max(0, depth) * 0.23;
        context.beginPath();
        context.moveTo(start.x, start.y);
        context.lineTo(end.x, end.y);
        context.strokeStyle = `rgba(119, 153, 255, ${alpha})`;
        context.stroke();
      };

      latitudes.forEach((row) => {
        for (let index = 0; index < row.length - 1; index += 1) {
          drawSegment(row[index], row[index + 1]);
        }
      });

      for (let rowIndex = 0; rowIndex < latitudes.length - 1; rowIndex += 1) {
        const currentRow = latitudes[rowIndex];
        const nextRow = latitudes[rowIndex + 1];
        for (let index = 0; index < currentRow.length; index += 1) {
          drawSegment(currentRow[index], nextRow[index]);
        }
      }

      latitudes.forEach((row) => {
        row.slice(0, -1).forEach((point) => {
          if (point.depth > 0.72) {
            context.beginPath();
            context.arc(point.x, point.y, 1.35, 0, Math.PI * 2);
            context.fillStyle = `rgba(113, 231, 220, ${0.34 + point.depth * 0.42})`;
            context.fill();
          }
        });
      });

      const orbitRotation = rotation * 0.56;
      context.translate(centerX, centerY);
      context.rotate(orbitRotation);
      context.beginPath();
      context.ellipse(0, 0, radius * 1.48, radius * 0.42, 0, 0, Math.PI * 2);
      context.strokeStyle = 'rgba(45, 212, 191, 0.23)';
      context.lineWidth = 1.15;
      context.stroke();

      const orbitAngle = rotation * 2.1;
      const orbitX = Math.cos(orbitAngle) * radius * 1.48;
      const orbitY = Math.sin(orbitAngle) * radius * 0.42;
      const glow = context.createRadialGradient(orbitX, orbitY, 1, orbitX, orbitY, 16);
      glow.addColorStop(0, 'rgba(94, 234, 212, 0.9)');
      glow.addColorStop(1, 'rgba(94, 234, 212, 0)');
      context.beginPath();
      context.arc(orbitX, orbitY, 16, 0, Math.PI * 2);
      context.fillStyle = glow;
      context.fill();
      context.beginPath();
      context.arc(orbitX, orbitY, 3.2, 0, Math.PI * 2);
      context.fillStyle = '#99f6e4';
      context.fill();
      context.restore();
    };

    const drawParticles = () => {
      particles.forEach((particle, index) => {
        if (!reduceMotion) {
          particle.x += particle.vx;
          particle.y += particle.vy;
          if (particle.x < -20) particle.x = width + 20;
          if (particle.x > width + 20) particle.x = -20;
          if (particle.y < -20) particle.y = height + 20;
          if (particle.y > height + 20) particle.y = -20;
        }

        context.beginPath();
        context.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
        context.fillStyle = 'rgba(103, 232, 249, 0.45)';
        context.fill();

        for (let otherIndex = index + 1; otherIndex < particles.length; otherIndex += 1) {
          const other = particles[otherIndex];
          const dx = particle.x - other.x;
          const dy = particle.y - other.y;
          const distance = Math.sqrt(dx * dx + dy * dy);
          if (distance < 125) {
            context.beginPath();
            context.moveTo(particle.x, particle.y);
            context.lineTo(other.x, other.y);
            context.strokeStyle = `rgba(45, 212, 191, ${0.1 * (1 - distance / 125)})`;
            context.lineWidth = 0.65;
            context.stroke();
          }
        }
      });
    };

    const draw = () => {
      context.clearRect(0, 0, width, height);
      drawParticles();
      drawGlobe();

      if (!reduceMotion) {
        rotation += 0.0022;
        animationFrame = window.requestAnimationFrame(draw);
      }
    };

    resize();
    draw();
    window.addEventListener('resize', resize);

    return () => {
      window.removeEventListener('resize', resize);
      window.cancelAnimationFrame(animationFrame);
    };
  }, []);

  return <canvas ref={canvasRef} className="ai-ambient" aria-hidden="true" />;
}
