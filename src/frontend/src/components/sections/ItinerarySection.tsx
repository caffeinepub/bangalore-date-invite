import { useFadeInOnView } from '../../hooks/useFadeInOnView';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { MapPin, Utensils, IceCream, MessageCircle } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

interface ItineraryStep {
  icon: LucideIcon;
  title: string;
  description: string;
}

const itinerarySteps: ItineraryStep[] = [
  {
    icon: MapPin,
    title: 'Start with a walk around Shivaji Nagar',
    description: 'We will begin our evening strolling through the vibrant streets, soaking in the local atmosphere and energy.',
  },
  {
    icon: MapPin,
    title: 'Explore the streets of Frazer Town',
    description: 'Discover the charming lanes and hidden corners of this beautiful neighborhood together.',
  },
  {
    icon: Utensils,
    title: 'Try delicious food together',
    description: 'Share a meal at one of the amazing local spots - good food always tastes better with great company.',
  },
  {
    icon: IceCream,
    title: 'End with dessert and long conversations',
    description: 'We will wrap up with something sweet while talking about everything and nothing under the evening sky.',
  },
];

export function ItinerarySection() {
  const fadeInRef = useFadeInOnView<HTMLElement>();

  return (
    <section ref={fadeInRef} className="py-16 px-4">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl sm:text-5xl font-serif font-bold text-romantic-text mb-4">
            Our Evening Together
          </h2>
          <p className="text-romantic-text/70 text-lg">
            Here's what I have in mind for us
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          {itinerarySteps.map((step, index) => {
            const Icon = step.icon;
            return (
              <Card
                key={index}
                className="bg-white/80 backdrop-blur-sm border-romantic-border/30 hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              >
                <CardHeader>
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-12 h-12 rounded-full bg-gradient-to-br from-romantic-peach to-romantic-rose flex items-center justify-center">
                      <Icon className="h-6 w-6 text-white" />
                    </div>
                    <CardTitle className="text-lg text-romantic-text leading-snug">
                      {step.title}
                    </CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-romantic-text/70 text-sm leading-relaxed">
                    {step.description}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
