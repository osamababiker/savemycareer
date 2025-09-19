import MissionSection from '../MissionSection';
import { ThemeProvider } from '../ThemeProvider';
import { messages } from '@/lib/messages';

export default function MissionSectionExample() {
  return (
    <ThemeProvider defaultTheme="light">
      <MissionSection
        messages={messages.en}
        locale="en"
      />
    </ThemeProvider>
  );
}