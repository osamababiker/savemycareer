import HeroSection from '../HeroSection';
import { ThemeProvider } from '../ThemeProvider';
import { messages } from '@/lib/messages';

export default function HeroSectionExample() {
  const handleJoinWaitlist = () => {
    console.log('Join waitlist clicked from hero');
  };
  
  return (
    <ThemeProvider defaultTheme="light">
      <HeroSection
        messages={messages.en}
        locale="en"
        onJoinWaitlist={handleJoinWaitlist}
      />
    </ThemeProvider>
  );
}