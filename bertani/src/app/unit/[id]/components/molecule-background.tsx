// components/MoleculeCard.tsx
import React, { useRef, useEffect, useState, FC } from 'react';

// Define an interface for the Particle properties
interface IParticle {
  x: number;
  y: number;
  radius: number;
  color: string;
  velocity: {
    x: number;
    y: number;
  };
  draw(ctx: CanvasRenderingContext2D): void;
  update(ctx: CanvasRenderingContext2D, canvas: HTMLCanvasElement, speed: number): void;
}

const MoleculeCard: FC = () => {
  // useRef to get a reference to the canvas element
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // useState to manage density and speed from user controls
  const [density, setDensity] = useState<number>(80);
  const [speed, setSpeed] = useState<number>(1.0);
  // useState to store the array of particles
  const [particles, setParticles] = useState<IParticle[]>([]);

  useEffect(() => {
    // Get the canvas element and its 2D rendering context
    const canvas = canvasRef.current;
    if (!canvas) return; // Ensure canvas exists
    const ctx = canvas.getContext('2d');
    if (!ctx) return; // Ensure context exists

    // Set canvas dimensions based on its parent container
    // This ensures the canvas is responsive to its parent's size
    canvas.width = canvas.parentElement?.offsetWidth || 600;
    canvas.height = canvas.parentElement?.offsetHeight || 400;

    // Particle class definition, implementing the IParticle interface
    class Particle implements IParticle {
      // Explicitly declare the velocity property
      public velocity: { x: number; y: number; }; 

      constructor(public x: number, public y: number, public radius: number, public color: string) {
        // Initialize random velocities for movement
        this.velocity = {
          x: (Math.random() - 0.5) * speed, // Horizontal velocity
          y: (Math.random() - 0.5) * speed, // Vertical velocity
        };
      }

      // Method to draw the particle on the canvas
      draw(ctx: CanvasRenderingContext2D) {
        ctx.beginPath(); // Start drawing a new path
        // Draw a circle for the particle
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2, false);
        ctx.fillStyle = this.color; // Set fill color
        ctx.fill(); // Fill the circle
        ctx.closePath(); // Close the path
      }

      // Method to update particle's position and handle boundary collisions
      update(ctx: CanvasRenderingContext2D, canvas: HTMLCanvasElement, currentSpeed: number) {
        // Reverse X velocity if hitting horizontal boundaries
        if (this.x + this.radius > canvas.width || this.x - this.radius < 0) {
          this.velocity.x = -this.velocity.x;
        }
        // Reverse Y velocity if hitting vertical boundaries
        if (this.y + this.radius > canvas.height || this.y - this.radius < 0) {
          this.velocity.y = -this.velocity.y;
        }

        // Update position based on velocity and current speed
        this.x += this.velocity.x * currentSpeed;
        this.y += this.velocity.y * currentSpeed;

        this.draw(ctx); // Redraw the particle at its new position
      }
    }

    // Function to create and initialize particles based on the current density
    const createParticles = () => {
      const newParticles: IParticle[] = [];
      for (let i = 0; i < density; i++) {
        const radius = 2 + Math.random() * 3; // Random radius for variation
        // Ensure particles spawn fully within canvas bounds
        const x = Math.random() * (canvas.width - radius * 2) + radius;
        const y = Math.random() * (canvas.height - radius * 2) + radius;
        newParticles.push(new Particle(x, y, radius, 'rgba(255, 255, 255, 0.8)'));
      }
      setParticles(newParticles); // Update the state with new particles
    };

    // Initialize particles when the component mounts or density changes
    createParticles();

    // Animation loop using requestAnimationFrame for smooth animation
    let animationFrameId: number;
    const animate = () => {
      // Clear the canvas with a slight transparent black, creating a trail effect
      ctx.fillStyle = 'rgba(0, 0, 0, 0.1)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      
      // Update and draw each particle
      particles.forEach(particle => {
        particle.update(ctx, canvas, speed);
      });

      // Request the next animation frame
      animationFrameId = requestAnimationFrame(animate);
    };

    animate(); // Start the animation loop

    // Cleanup function: cancel animation frame on component unmount
    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, [density, speed]); // Effect dependencies: re-run when density or speed changes

  return (
    <div className="molecule-card">
      <canvas ref={canvasRef} className="molecule-canvas"></canvas>
      <div className="controls-container">
        <label>
          Density: <span className="value-display">{density}</span>
          <input
            type="range"
            min="10"
            max="200"
            value={density}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setDensity(Number(e.target.value))}
          />
        </label>
        <label>
          Speed: <span className="value-display">{speed.toFixed(1)}</span>
          <input
            type="range"
            min="0.1" // Adjusted min speed to allow very slow movement
            max="3"
            step="0.1"
            value={speed}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSpeed(Number(e.target.value))}
          />
        </label>
      </div>
    </div>
  );
};

export default MoleculeCard;
