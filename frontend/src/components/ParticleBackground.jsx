import React, { useEffect, useRef } from 'react';

const ParticleBackground = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let animationFrameId;
    
    // Set canvas size
    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Particle class representing digital bits transforming to leaves
    class Particle {
      constructor() {
        this.reset();
        this.y = Math.random() * canvas.height;
        this.opacity = Math.random() * 0.5 + 0.3;
      }

      reset() {
        this.x = Math.random() * canvas.width;
        this.y = -10;
        this.size = Math.random() * 3 + 1;
        this.speedY = Math.random() * 1 + 0.5;
        this.speedX = Math.random() * 0.5 - 0.25;
        this.morphProgress = 0;
        this.morphSpeed = Math.random() * 0.01 + 0.005;
        this.opacity = Math.random() * 0.5 + 0.3;
      }

      update() {
        this.y += this.speedY;
        this.x += this.speedX;
        this.morphProgress += this.morphSpeed;

        if (this.y > canvas.height || this.x < 0 || this.x > canvas.width) {
          this.reset();
        }
      }

      draw() {
        ctx.save();
        ctx.globalAlpha = this.opacity;
        
        // Morph from square (digital bit) to leaf shape
        const morph = Math.min(this.morphProgress, 1);
        
        if (morph < 0.5) {
          // Digital bit (square with glow)
          const gradient = ctx.createRadialGradient(this.x, this.y, 0, this.x, this.y, this.size * 3);
          gradient.addColorStop(0, `rgba(143, 236, 120, ${0.8 * (1 - morph * 2)})`);
          gradient.addColorStop(1, 'rgba(143, 236, 120, 0)');
          
          ctx.fillStyle = gradient;
          ctx.fillRect(this.x - this.size, this.y - this.size, this.size * 2, this.size * 2);
        } else {
          // Leaf shape
          const leafMorph = (morph - 0.5) * 2;
          ctx.fillStyle = `rgba(129, 221, 103, ${leafMorph})`;
          ctx.strokeStyle = `rgba(13, 121, 22, ${leafMorph * 0.5})`;
          ctx.lineWidth = 0.5;
          
          ctx.beginPath();
          ctx.moveTo(this.x, this.y - this.size * 2);
          ctx.quadraticCurveTo(
            this.x + this.size * 2, 
            this.y, 
            this.x, 
            this.y + this.size * 2
          );
          ctx.quadraticCurveTo(
            this.x - this.size * 2, 
            this.y, 
            this.x, 
            this.y - this.size * 2
          );
          ctx.fill();
          ctx.stroke();
        }
        
        ctx.restore();
      }
    }

    // Create particles
    const particles = [];
    const particleCount = 50;
    for (let i = 0; i < particleCount; i++) {
      particles.push(new Particle());
    }

    // Animation loop
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      particles.forEach(particle => {
        particle.update();
        particle.draw();
      });

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    // Cleanup
    return () => {
      window.removeEventListener('resize', resizeCanvas);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed top-0 left-0 w-full h-full pointer-events-none z-0"
      style={{ opacity: 0.6 }}
    />
  );
};

export default ParticleBackground;
