import { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';

export function EvasiveButton() {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [evasionCount, setEvasionCount] = useState(0);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const maxEvasions = 5; // Limit evasions to avoid frustration

  const moveButton = () => {
    if (evasionCount >= maxEvasions) {
      return; // Stop evading after max attempts
    }

    if (!containerRef.current || !buttonRef.current) return;

    const container = containerRef.current.getBoundingClientRect();
    const button = buttonRef.current.getBoundingClientRect();

    // Calculate safe movement area
    const maxX = 200;
    const maxY = 100;

    // Generate random position within bounds
    const newX = (Math.random() - 0.5) * maxX;
    const newY = (Math.random() - 0.5) * maxY;

    setPosition({ x: newX, y: newY });
    setEvasionCount((prev) => prev + 1);
  };

  const handleMouseEnter = () => {
    moveButton();
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    e.preventDefault();
    moveButton();
  };

  const handleClick = () => {
    if (evasionCount >= maxEvasions) {
      // After max evasions, show a playful message
      alert("Okay, okay! I get it. But are you sure? 🥺");
    }
  };

  return (
    <div ref={containerRef} className="relative h-20 w-64">
      <Button
        ref={buttonRef}
        variant="outline"
        size="lg"
        onMouseEnter={handleMouseEnter}
        onTouchStart={handleTouchStart}
        onClick={handleClick}
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-lg px-8 py-6 bg-white/80 backdrop-blur-sm border-2 border-romantic-border hover:bg-romantic-cream transition-all duration-200 rounded-full"
        style={{
          transform: `translate(calc(-50% + ${position.x}px), calc(-50% + ${position.y}px))`,
          transition: 'transform 0.3s ease-out',
        }}
      >
        {evasionCount >= maxEvasions ? 'Really? 🥺' : 'Think Again? 🤔'}
      </Button>
    </div>
  );
}
