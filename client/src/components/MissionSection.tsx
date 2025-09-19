import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { type Locale } from "@/lib/i18n";
import { type Messages } from "@/lib/messages";
import { Zap, Target, TrendingUp } from "lucide-react";

interface MissionSectionProps {
  messages: Messages;
  locale: Locale;
}

const icons = [Zap, Target, TrendingUp];

export default function MissionSection({ messages, locale }: MissionSectionProps) {
  return (
    <section id="mission" className={`py-20 lg:py-32 ${locale === 'ar' ? 'font-arabic' : ''}`} dir={locale === 'ar' ? 'rtl' : 'ltr'}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mx-auto max-w-2xl text-center">
          <Badge variant="secondary" className="mb-4 text-sm font-medium">
            {locale === 'ar' ? 'رؤيتنا' : 'Our Vision'}
          </Badge>
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            {messages.mission.title}
          </h2>
          <p className="mt-4 text-lg leading-8 text-muted-foreground">
            {messages.mission.subtitle}
          </p>
        </div>

        {/* Description */}
        <div className="mx-auto max-w-4xl mt-12">
          <p className="text-base leading-7 text-muted-foreground text-center">
            {messages.mission.description}
          </p>
        </div>

        {/* Features Grid */}
        <div className="mt-16 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {messages.mission.features.map((feature: any, index: number) => {
            const Icon = icons[index];
            return (
              <Card key={index} className="relative overflow-hidden group hover-elevate border-card-border">
                <CardContent className="p-8">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="rounded-lg bg-primary/10 p-3">
                      <Icon className="h-6 w-6 text-primary" />
                    </div>
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {feature.description}
                  </p>
                </CardContent>
                
                {/* Subtle gradient overlay on hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
              </Card>
            );
          })}
        </div>

        {/* Call to Action */}
        <div className="mx-auto max-w-2xl mt-16 text-center">
          <div className="rounded-lg bg-gradient-to-r from-primary/10 via-chart-2/10 to-chart-3/10 p-8">
            <h3 className="text-2xl font-bold text-foreground mb-4">
              {locale === 'ar' ? 'مستعد للبدء؟' : 'Ready to Begin Your Transformation?'}
            </h3>
            <p className="text-muted-foreground mb-6">
              {locale === 'ar' 
                ? 'انضم لآلاف المهنيين الذين يعيدون تشكيل مستقبلهم المهني معنا.'
                : 'Join thousands of professionals who are reshaping their career future with us.'
              }
            </p>
            <div className="flex flex-wrap items-center justify-center gap-2">
              <Badge variant="outline">{locale === 'ar' ? 'تدريب شامل' : 'Comprehensive Training'}</Badge>
              <Badge variant="outline">{locale === 'ar' ? 'دعم مستمر' : 'Ongoing Support'}</Badge>
              <Badge variant="outline">{locale === 'ar' ? 'شبكة مهنية' : 'Professional Network'}</Badge>
              <Badge variant="outline">{locale === 'ar' ? 'ضمان النجاح' : 'Success Guarantee'}</Badge>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}