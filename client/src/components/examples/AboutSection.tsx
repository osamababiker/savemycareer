import AboutSection from '../AboutSection';
import { ThemeProvider } from '../ThemeProvider';
import { messages } from '@/lib/messages';

export default function AboutSectionExample() {
  return (
    <ThemeProvider defaultTheme="light">
      <AboutSection
        messages={messages.en}
        locale="en"
      />
    </ThemeProvider>
  );
}