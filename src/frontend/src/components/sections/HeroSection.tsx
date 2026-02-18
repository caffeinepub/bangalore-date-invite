import { useFadeInOnView } from '../../hooks/useFadeInOnView';
import { MusicToggle } from '../MusicToggle';
import { Heart } from 'lucide-react';

export function HeroSection() {
  const fadeInRef = useFadeInOnView<HTMLElement>();

  const scrollToDecision = () => {
    const decisionSection = document.getElementById('decision-section');
    if (decisionSection) {
      decisionSection.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  return (
    <section
      ref={fadeInRef}
      className="relative min-h-[85vh] flex flex-col items-center justify-center text-center px-4 py-12"
    >
      <div className="absolute top-4 right-4">
        <MusicToggle />
      </div>

      <div className="space-y-6 max-w-2xl">
        <div className="inline-block animate-float">
          <Heart className="h-16 w-16 text-romantic-rose fill-romantic-rose/20" />
        </div>
        
        <h1 className="text-5xl sm:text-6xl md:text-7xl font-serif font-bold text-romantic-text leading-tight">
          Will You Go on a Date With Me?
        </h1>
        
        <div className="h-1 w-24 mx-auto bg-gradient-to-r from-romantic-peach via-romantic-rose to-romantic-gold rounded-full" />
        
        <p className="text-lg sm:text-xl text-romantic-text/80 leading-relaxed max-w-xl mx-auto">
          I've been thinking about exploring the beautiful streets of Bangalore with you. 
          Let me take you on a journey through Shivaji Nagar and Frazer Town—
          a perfect evening filled with walks, food, and conversations.
        </p>

        <button
          onClick={scrollToDecision}
          className="mt-8 inline-flex items-center gap-2 px-8 py-3 bg-romantic-peach text-white rounded-full hover:bg-romantic-rose transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-xl"
        >
          See the Plan
          <span className="animate-bounce">↓</span>
        </button>
      </div>
    </section>
  );
}
