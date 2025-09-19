import { Button } from "@/components/ui/button";
import { ArrowRight, Play } from "lucide-react";
import { type Locale } from "@/lib/i18n";
import { type Messages } from "@/lib/messages";
import heroImage from "@assets/generated_images/Futuristic_professional_workspace_hero_49251f8b.png";

interface HeroSectionProps {
  messages: Messages;
  locale: Locale;
  onJoinWaitlist: () => void;
}

export default function HeroSection({ messages, locale, onJoinWaitlist }: HeroSectionProps) {
  const handleLearnMore = () => {
    console.log('Learn more clicked');
    // Scroll to mission section
    document.getElementById('mission')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className={`relative overflow-hidden py-20 lg:py-32 ${locale === 'ar' ? 'font-arabic' : ''}`} dir={locale === 'ar' ? 'rtl' : 'ltr'}>
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src={heroImage} 
          alt="Future workspace"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/85 to-background/95 dark:from-background/98 dark:via-background/90 dark:to-background/98" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background/50" />
      </div>

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-6xl lg:text-7xl">
            {messages.hero.title}{" "}
            <span className="bg-gradient-to-r from-primary via-chart-2 to-chart-3 bg-clip-text text-transparent">
              {messages.hero.superEmployee}
            </span>
          </h1>
          
          <p className="mt-6 text-lg leading-8 text-muted-foreground sm:text-xl">
            {messages.hero.subtitle}
          </p>
          
          <p className="mt-4 text-base leading-7 text-muted-foreground max-w-2xl mx-auto">
            {messages.hero.description}
          </p>

          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button
              size="lg"
              onClick={onJoinWaitlist}
              className="group gap-2 font-semibold px-8 py-3"
              data-testid="button-hero-cta"
            >
              {messages.hero.cta}
              <ArrowRight className={`h-4 w-4 transition-transform group-hover:translate-x-1 ${locale === 'ar' ? 'rtl-flip' : ''}`} />
            </Button>
            
            <Button
              variant="outline"
              size="lg"
              onClick={handleLearnMore}
              className="group gap-2 font-semibold px-8 py-3 bg-background/80 backdrop-blur-sm border-primary/20"
              data-testid="button-hero-secondary"
            >
              <Play className="h-4 w-4" />
              {messages.hero.ctaSecondary}
            </Button>
          </div>

          {/* Trust indicators */}
          <div className="mt-16 pt-8 border-t border-border/50">
            <p className="text-sm text-muted-foreground mb-6">
              {locale === 'ar' ? 'موثوق به من قبل المهنيين في الشركات الرائدة' : 'Trusted by professionals at leading companies'}
            </p>
            <div className="flex items-center justify-center gap-8 opacity-60">
              {/* Company logos placeholder - would be actual logos in production */}
              <div className="text-2xl font-bold text-muted-foreground">Microsoft</div>
              <div className="text-2xl font-bold text-muted-foreground">Google</div>
              <div className="text-2xl font-bold text-muted-foreground">Amazon</div>
              <div className="text-2xl font-bold text-muted-foreground">Apple</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}