import LanguageSwitcher from '../LanguageSwitcher';
import { useState } from 'react';

export default function LanguageSwitcherExample() {
  const [locale, setLocale] = useState<'en' | 'ar'>('en');
  
  return (
    <LanguageSwitcher
      currentLocale={locale}
      onLocaleChange={setLocale}
      toggleLabel={locale === 'en' ? 'العربية' : 'English'}
    />
  );
}