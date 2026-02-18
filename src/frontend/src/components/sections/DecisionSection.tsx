import { useFadeInOnView } from '../../hooks/useFadeInOnView';
import { Button } from '@/components/ui/button';
import { EvasiveButton } from '../EvasiveButton';
import { Sparkles } from 'lucide-react';

interface DecisionSectionProps {
  onConfirm: () => void;
}

export function DecisionSection({ onConfirm }: DecisionSectionProps) {
  const fadeInRef = useFadeInOnView<HTMLElement>();

  const handleYesClick = () => {
    // Open WhatsApp link in a new tab
    window.open('https://wa.me/8073023217?text=I%20said%20YES%20to%20our%20Shivaji%20Nagar%20%26%20Frazer%20Town%20date%20❤️', '_blank');
    
    // Still trigger the confirmation UI transition
    onConfirm();
  };

  return (
    <section
      id="decision-section"
      ref={fadeInRef}
      className="py-16 px-4 min-h-[60vh] flex items-center justify-center"
    >
      <div className="max-w-2xl mx-auto text-center space-y-8">
        <div className="space-y-4">
          <Sparkles className="h-12 w-12 text-romantic-gold mx-auto animate-pulse" />
          <h2 className="text-4xl sm:text-5xl font-serif font-bold text-romantic-text">
            So, what do you say?
          </h2>
          <p className="text-lg text-romantic-text/70">
            I promise it'll be an evening to remember
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-6 pt-8">
          <Button
            onClick={handleYesClick}
            size="lg"
            className="text-xl px-12 py-8 bg-gradient-to-r from-romantic-peach to-romantic-rose hover:from-romantic-rose hover:to-romantic-peach text-white rounded-full shadow-2xl hover:shadow-romantic-rose/50 transition-all duration-300 hover:scale-110 border-0"
          >
            Yes! Let's go! ❤️
          </Button>

          <EvasiveButton />
        </div>

        <p className="text-sm text-romantic-text/50 italic pt-4">
          (Hint: There's really only one right answer here 😊)
        </p>
      </div>
    </section>
  );
}
