import { type Locale } from "@/lib/i18n";
import { type Messages } from "@/lib/messages";

interface FooterProps {
  messages: Messages;
  locale: Locale;
}

export default function Footer({ messages, locale }: FooterProps) {
  return (
    <footer className={`border-t bg-muted/30 ${locale === 'ar' ? 'font-arabic' : ''}`} dir={locale === 'ar' ? 'rtl' : 'ltr'}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center">
          <div className="mb-4">
            <h3 className="text-lg font-semibold text-foreground mb-2">
              SaveMyCareer.ai
            </h3>
            <p className="text-sm text-muted-foreground max-w-md mx-auto">
              {messages.footer.mission}
            </p>
          </div>
          
          <div className="pt-8 border-t border-border">
            <p className="text-sm text-muted-foreground">
              {messages.footer.company}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}