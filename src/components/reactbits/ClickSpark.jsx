import React, { useEffect, useRef } from 'react';

export default function ClickSpark({
  sparkColor = "#60a5fa",
  sparkSize = 10,
  sparkCount = 8,
  duration = 500,
  extraScale = 1.3
}) {
  const canvasRef = useRef(null);
  const sparksRef = useRef([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    let animationFrameId;

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const now = Date.now();
      sparksRef.current = sparksRef.current.filter((spark) => {
        const elapsed = now - spark.startTime;
        if (elapsed > duration) return false;

        const progress = elapsed / duration;
        const currentDistance = spark.distance * progress * extraScale;
        const currentSize = spark.size * (1 - progress);

        const x = spark.x + Math.cos(spark.angle) * currentDistance;
        const y = spark.y + Math.sin(spark.angle) * currentDistance;

        ctx.save();
        ctx.beginPath();
        ctx.arc(x, y, Math.max(0, currentSize), 0, Math.PI * 2);
        ctx.fillStyle = spark.color;
        ctx.shadowColor = spark.color;
        ctx.shadowBlur = 8;
        ctx.globalAlpha = 1 - progress;
        ctx.fill();
        ctx.restore();

        return true;
      });

      animationFrameId = requestAnimationFrame(animate);
    };

    animationFrameId = requestAnimationFrame(animate);

    const handleClick = (e) => {
      const x = e.clientX;
      const y = e.clientY;
      const now = Date.now();

      const colors = ['#60a5fa', '#818cf8', '#38bdf8', '#c084fc', '#ffffff'];

      for (let i = 0; i < sparkCount; i++) {
        const angle = (Math.PI * 2 * i) / sparkCount + (Math.random() - 0.5) * 0.5;
        const distance = 40 + Math.random() * 45;
        const size = sparkSize * (0.6 + Math.random() * 0.8);
        const color = colors[Math.floor(Math.random() * colors.length)] || sparkColor;

        sparksRef.current.push({
          x,
          y,
          angle,
          distance,
          size,
          color,
          startTime: now,
        });
      }
    };

    window.addEventListener('click', handleClick);

    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('click', handleClick);
      cancelAnimationFrame(animationFrameId);
    };
  }, [sparkColor, sparkSize, sparkCount, duration, extraScale]);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 z-50"
    />
  );
}
