import { useFadeInOnView } from '../../hooks/useFadeInOnView';
import { Heart, Sparkles, MapPin } from 'lucide-react';

export function ConfirmationSection() {
  const fadeInRef = useFadeInOnView<HTMLElement>();

  return (
    <section
      ref={fadeInRef}
      className="min-h-[90vh] flex items-center justify-center px-4 py-12"
    >
      <div className="max-w-2xl mx-auto text-center space-y-8">
        <div className="relative">
          <div className="absolute inset-0 flex items-center justify-center">
            <Sparkles className="h-32 w-32 text-romantic-gold/20 animate-pulse" />
          </div>
          <Heart className="relative h-24 w-24 text-romantic-rose fill-romantic-rose mx-auto animate-heartbeat" />
        </div>

        <div className="space-y-4">
          <h1 className="text-5xl sm:text-6xl md:text-7xl font-serif font-bold text-romantic-text leading-tight">
            Yay! It's a date in Shivaji Nagar & Frazer Town ❤️
          </h1>
          
          <div className="h-1 w-32 mx-auto bg-gradient-to-r from-romantic-peach via-romantic-rose to-romantic-gold rounded-full" />
        </div>

        <div className="space-y-6 pt-8">
          <p className="text-xl sm:text-2xl text-romantic-text/80 leading-relaxed">
            I'm so excited! This is going to be wonderful.
          </p>
          
          <div className="bg-white/60 backdrop-blur-sm rounded-3xl p-8 shadow-xl border border-romantic-border/30">
            <div className="flex items-center justify-center gap-3 mb-4">
              <MapPin className="h-6 w-6 text-romantic-peach" />
              <h3 className="text-2xl font-serif font-bold text-romantic-text">
                What's Next?
              </h3>
            </div>
            <p className="text-romantic-text/70 leading-relaxed">
              I'll reach out soon with the details—the perfect time, 
              our meeting spot, and all the little surprises I have planned. 
              Get ready for an unforgettable evening in Bangalore!
            </p>
          </div>

          <div className="pt-6 space-y-2">
            <p className="text-romantic-text/60 text-sm">
              Can't wait to see you! 💫
            </p>
          </div>
        </div>

        {/* Decorative floating elements */}
        <div className="absolute top-20 left-10 animate-float-slow">
          <Heart className="h-8 w-8 text-romantic-rose/30 fill-romantic-rose/10" />
        </div>
        <div className="absolute bottom-20 right-10 animate-float-delayed">
          <Sparkles className="h-10 w-10 text-romantic-gold/30" />
        </div>
      </div>
    </section>
  );
}
