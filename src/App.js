import { useEffect, useRef, useState } from 'react';

export default function MatrixScreen() {
  const canvasRef = useRef(null);
  const textRef = useRef(null);
  const [mousePos, setMousePos] = useState({ x: -1000, y: -1000 });

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');

    // Set canvas to full screen
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    // Matrix characters - katakana, latin letters, and numbers
    const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789@#$%^&*()_+-=[]{}|;:,.<>?アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン';

    const fontSize = 16;
    const columns = Math.floor(canvas.width / fontSize);

    // Array to track the y position of each column
    const drops = Array(columns).fill(1);

    function draw() {
      // Add semi-transparent black to create fade effect
      ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Set text style
      ctx.fillStyle = '#0F0'; // Bright green
      ctx.font = `${fontSize}px monospace`;

      // Loop through columns
      for (let i = 0; i < drops.length; i++) {
        // Pick random character
        const text = characters[Math.floor(Math.random() * characters.length)];

        // Draw the character
        ctx.fillText(text, i * fontSize, drops[i] * fontSize);

        // Reset drop to top randomly or when it reaches bottom
        if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
          drops[i] = 0;
        }

        // Move drop down
        drops[i]++;
      }
    }

    // Animation loop
    const interval = setInterval(draw, 33);

    // Handle window resize
    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);

    return () => {
      clearInterval(interval);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  const handleMouseMove = (e) => {
    if (textRef.current) {
      const rect = textRef.current.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      setMousePos({ x, y });
    }
  };

  return (
    <div className="relative w-full h-screen bg-black overflow-hidden" onMouseMove={handleMouseMove}>
      <canvas
        ref={canvasRef}
        className="absolute inset-0"
      />
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none">
        <h1 ref={textRef} className="text-6xl font-mono font-bold relative text-center whitespace-nowrap">
          <span className="text-transparent">
            YOU ARE OFFLINE
          </span>
          <span
            className="absolute inset-0 text-green-400"
            style={{
              clipPath: `circle(160px at ${mousePos.x}px ${mousePos.y}px)`
            }}
          >
            YOU ARE OFFLINE
          </span>
        </h1>
      </div>
    </div>
  );
}