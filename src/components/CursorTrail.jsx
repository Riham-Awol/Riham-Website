import { useEffect, useRef } from 'react';

export default function CursorTrail() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    let particles = [];
    const handleMouse = (e) => {
      particles.push({ x: e.clientX, y: e.clientY, size: Math.random() * 5 + 2, life: 30 });
    };
    window.addEventListener('mousemove', handleMouse);

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p, i) => {
        p.life--;
        p.size *= 0.96;
        ctx.fillStyle = `rgba(254, 186, 23, ${p.life / 40})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
        if (p.life <= 0) particles.splice(i, 1);
      });
      requestAnimationFrame(animate);
    };
    animate();

    return () => window.removeEventListener('mousemove', handleMouse);
  }, []);

  return <canvas ref={canvasRef} className="fixed inset-0 pointer-events-none z-50" />;
}

// import { useEffect, useRef } from 'react';

// export default function CursorTrail() {
//   const canvasRef = useRef(null);

//   useEffect(() => {
//     const canvas = canvasRef.current;
//     const ctx = canvas.getContext('2d');

//     const resize = () => {
//       canvas.width = window.innerWidth;
//       canvas.height = window.innerHeight;
//     };

//     resize();
//     window.addEventListener('resize', resize);

//     const particles = [];

//     const addParticle = (e) => {
//       particles.push({
//         x: e.clientX,
//         y: e.clientY,
//         size: Math.random() * 4 + 1.5,
//         life: 25,
//       });
//     };

//     window.addEventListener('mousemove', addParticle);

//     const animate = () => {
//       ctx.clearRect(0, 0, canvas.width, canvas.height);

//       for (let i = particles.length - 1; i >= 0; i--) {
//         const p = particles[i];

//         p.life--;
//         p.size *= 0.94;

//         // Soft glowing theme colors
//         ctx.fillStyle = `rgba(218, 192, 163, ${p.life / 25})`; // #DAC0A3 fade
//         ctx.beginPath();
//         ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
//         ctx.fill();

//         if (p.life <= 0) particles.splice(i, 1);
//       }

//       requestAnimationFrame(animate);
//     };

//     animate();

//     return () => {
//       window.removeEventListener('mousemove', addParticle);
//       window.removeEventListener('resize', resize);
//     };
//   }, []);

//   return (
//     <canvas
//       ref={canvasRef}
//       className="fixed inset-0 pointer-events-none z-50"
//     />
//   );
// }
