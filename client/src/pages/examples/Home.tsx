import Home from '../Home';
import { ThemeProvider } from '@/components/ThemeProvider';
import { messages } from '@/lib/messages';
import { Toaster } from '@/components/ui/toaster';

export default function HomeExample() {
  const handleJoinWaitlist = () => {
    console.log('Join waitlist clicked from home');
  };

  const handleWaitlistSubmit = (data: any) => {
    console.log('Waitlist form submitted:', data);
  };
  
  return (
    <ThemeProvider defaultTheme="light">
      <Home
        messages={messages.en}
        locale="en"
        onJoinWaitlist={handleJoinWaitlist}
        onWaitlistSubmit={handleWaitlistSubmit}
      />
      <Toaster />
    </ThemeProvider>
  );
}