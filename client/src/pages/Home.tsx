import HeroSection from "@/components/HeroSection";
import MissionSection from "@/components/MissionSection";
import WaitlistForm from "@/components/WaitlistForm";
import { type Locale } from "@/lib/i18n";
import { type Messages } from "@/lib/messages";

interface HomeProps {
  messages: Messages;
  locale: Locale;
  onJoinWaitlist?: () => void;
  onWaitlistSubmit?: (data: any) => void;
}

export default function Home({ messages, locale, onJoinWaitlist, onWaitlistSubmit }: HomeProps) {
  const handleJoinWaitlist = () => {
    // Scroll to waitlist form
    document.getElementById('waitlist')?.scrollIntoView({ behavior: 'smooth' });
    if (onJoinWaitlist) {
      onJoinWaitlist();
    }
    console.log('Scrolling to waitlist form');
  };

  return (
    <main className="min-h-screen">
      <HeroSection
        messages={messages}
        locale={locale}
        onJoinWaitlist={handleJoinWaitlist}
      />
      <MissionSection
        messages={messages}
        locale={locale}
      />
      <div id="waitlist">
        <WaitlistForm
          messages={messages}
          locale={locale}
          onSubmit={onWaitlistSubmit}
        />
      </div>
    </main>
  );
}