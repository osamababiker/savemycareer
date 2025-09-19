import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { type Locale } from "@/lib/i18n";
import { type Messages } from "@/lib/messages";

interface AboutSectionProps {
  messages: Messages;
  locale: Locale;
}

export default function AboutSection({ messages, locale }: AboutSectionProps) {
  return (
    <section className={`py-20 lg:py-32 ${locale === 'ar' ? 'font-arabic' : ''}`} dir={locale === 'ar' ? 'rtl' : 'ltr'}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mx-auto max-w-2xl text-center mb-16">
          <Badge variant="secondary" className="mb-4 text-sm font-medium">
            {locale === 'ar' ? 'قصتنا' : 'Our Story'}
          </Badge>
          <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            {messages.about.title}
          </h1>
          <p className="mt-4 text-lg leading-8 text-muted-foreground">
            {messages.about.subtitle}
          </p>
        </div>

        {/* Content */}
        <div className="mx-auto max-w-4xl space-y-8">
          {messages.about.content.map((paragraph: string, index: number) => (
            <p key={index} className="text-base leading-7 text-muted-foreground">
              {paragraph}
            </p>
          ))}
        </div>

        {/* Stats */}
        <div className="mt-20">
          <h2 className="text-2xl font-bold text-center text-foreground mb-12">
            {locale === 'ar' ? 'إنجازاتنا بالأرقام' : 'Our Impact in Numbers'}
          </h2>
          <div className="grid grid-cols-2 gap-8 lg:grid-cols-4">
            {messages.about.stats.map((stat: any, index: number) => (
              <Card key={index} className="text-center hover-elevate border-card-border">
                <CardContent className="p-6">
                  <div className="text-3xl font-bold text-primary mb-2">
                    {stat.number}
                  </div>
                  <div className="text-sm text-muted-foreground font-medium">
                    {stat.label}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Mission Statement */}
        <div className="mt-20">
          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-border" />
            </div>
            <div className="relative flex justify-center">
              <span className="bg-background px-4 text-sm text-muted-foreground">
                {locale === 'ar' ? 'رسالتنا' : 'Our Mission'}
              </span>
            </div>
          </div>
          <div className="mt-8 text-center">
            <blockquote className="text-xl font-medium text-foreground italic max-w-3xl mx-auto">
              "{messages.footer.mission}"
            </blockquote>
          </div>
        </div>

        {/* Call to Action */}
        <div className="mt-20 text-center">
          <div className="rounded-lg bg-gradient-to-r from-primary/10 via-chart-2/10 to-chart-3/10 p-8 max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold text-foreground mb-4">
              {locale === 'ar' ? 'انضم إلى مجتمعنا' : 'Join Our Community'}
            </h3>
            <p className="text-muted-foreground mb-6">
              {locale === 'ar' 
                ? 'كن جزءاً من الثورة في التطوير المهني وابدأ رحلتك لتصبح موظفاً فائقاً.'
                : 'Be part of the professional development revolution and start your journey to become a super employee.'
              }
            </p>
            <div className="flex flex-wrap items-center justify-center gap-2">
              <Badge variant="outline">{locale === 'ar' ? 'مجتمع عالمي' : 'Global Community'}</Badge>
              <Badge variant="outline">{locale === 'ar' ? 'خبراء الصناعة' : 'Industry Experts'}</Badge>
              <Badge variant="outline">{locale === 'ar' ? 'تعلم مستمر' : 'Continuous Learning'}</Badge>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}