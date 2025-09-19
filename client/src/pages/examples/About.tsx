import About from '../About';
import { ThemeProvider } from '@/components/ThemeProvider';
import { messages } from '@/lib/messages';

export default function AboutExample() {
  return (
    <ThemeProvider defaultTheme="light">
      <About
        messages={messages.en}
        locale="en"
      />
    </ThemeProvider>
  );
}