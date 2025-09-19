import Footer from '../Footer';
import { ThemeProvider } from '../ThemeProvider';
import { messages } from '@/lib/messages';

export default function FooterExample() {
  return (
    <ThemeProvider defaultTheme="light">
      <Footer
        messages={messages.en}
        locale="en"
      />
    </ThemeProvider>
  );
}