import AboutSection from "@/components/AboutSection";
import { type Locale } from "@/lib/i18n";
import { type Messages } from "@/lib/messages";

interface AboutProps {
  messages: Messages;
  locale: Locale;
}

export default function About({ messages, locale }: AboutProps) {
  return (
    <main className="min-h-screen">
      <AboutSection
        messages={messages}
        locale={locale}
      />
    </main>
  );
}