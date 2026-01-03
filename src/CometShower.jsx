import { useEffect, useRef } from 'react';

const CometShower = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let animationFrameId;
    let comets = [];

    // Set canvas size to full screen
    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    
    window.addEventListener('resize', resizeCanvas);
    resizeCanvas(); // Initial sizing

    // Comet Class to manage each particle
    class Comet {
      constructor() {
        this.reset();
      }

      reset() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * -canvas.height; // Start above screen
        this.speed = Math.random() * 5 + 2;      // Random speed between 2 and 7
        this.size = Math.random() * 2 + 0.5;     // Random thickness
        this.length = Math.random() * 80 + 10;   // Random tail length
        this.angle = Math.PI / 4;                // 45 degree angle
        this.opacity = Math.random() * 0.5 + 0.1;// Random opacity for depth
      }

      update() {
        this.x += this.speed * Math.cos(this.angle);
        this.y += this.speed * Math.sin(this.angle);

        // If comet goes off screen (right or bottom), reset it
        if (this.x > canvas.width + 100 || this.y > canvas.height + 100) {
          this.reset();
          // Reset to a random position on the left or top edge to keep flow continuous
          if (Math.random() > 0.5) {
             this.x = Math.random() * -100; // Start from left
             this.y = Math.random() * canvas.height;
          } else {
             this.x = Math.random() * canvas.width;
             this.y = -100; // Start from top
          }
        }
      }

      draw() {
        ctx.beginPath();
        // Calculate the tail end position based on angle
        const tailX = this.x - this.length * Math.cos(this.angle);
        const tailY = this.y - this.length * Math.sin(this.angle);

        // Create a gradient for the tail (White Head -> Transparent Tail)
        const gradient = ctx.createLinearGradient(this.x, this.y, tailX, tailY);
        gradient.addColorStop(0, `rgba(0, 243, 255, ${this.opacity})`); // Cyan Head
        gradient.addColorStop(1, 'rgba(0, 243, 255, 0)');              // Transparent Tail

        ctx.strokeStyle = gradient;
        ctx.lineWidth = this.size;
        ctx.lineCap = 'round';
        
        ctx.moveTo(this.x, this.y);
        ctx.lineTo(tailX, tailY);
        ctx.stroke();
      }
    }

    // Initialize 150 comets
    const initComets = () => {
      comets = [];
      for (let i = 0; i < 150; i++) {
        comets.push(new Comet());
      }
    };

    // Animation Loop
    const animate = () => {
      // Clear screen but leave a tiny bit of trail (optional, but clean clear is better for sharp stars)
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      comets.forEach(comet => {
        comet.update();
        comet.draw();
      });

      animationFrameId = window.requestAnimationFrame(animate);
    };

    initComets();
    animate();

    // Cleanup
    return () => {
      window.removeEventListener('resize', resizeCanvas);
      window.cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas 
      ref={canvasRef} 
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none', // Let clicks pass through
        zIndex: 0
      }}
    />
  );
};

export default CometShower;