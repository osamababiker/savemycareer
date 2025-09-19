import Navigation from '../Navigation';
import { ThemeProvider } from '../ThemeProvider';
import { messages } from '@/lib/messages';
import { useState } from 'react';

export default function NavigationExample() {
  const [locale, setLocale] = useState<'en' | 'ar'>('en');
  const [currentPath, setCurrentPath] = useState('/');
  
  return (
    <ThemeProvider defaultTheme="light">
      <Navigation
        messages={messages[locale]}
        locale={locale}
        onLocaleChange={setLocale}
        onNavigate={setCurrentPath}
        currentPath={currentPath}
      />
    </ThemeProvider>
  );
}