import WaitlistForm from '../WaitlistForm';
import { ThemeProvider } from '../ThemeProvider';
import { messages } from '@/lib/messages';
import { Toaster } from '@/components/ui/toaster';

export default function WaitlistFormExample() {
  const handleSubmit = (data: any) => {
    console.log('Form submitted:', data);
  };
  
  return (
    <ThemeProvider defaultTheme="light">
      <WaitlistForm
        messages={messages.en}
        locale="en"
        onSubmit={handleSubmit}
      />
      <Toaster />
    </ThemeProvider>
  );
}