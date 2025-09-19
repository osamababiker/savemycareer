import { Button } from "@/components/ui/button";
import { Globe } from "lucide-react";
import { type Locale } from "@/lib/i18n";

interface LanguageSwitcherProps {
  currentLocale: Locale;
  onLocaleChange: (locale: Locale) => void;
  toggleLabel: string;
}

export default function LanguageSwitcher({ currentLocale, onLocaleChange, toggleLabel }: LanguageSwitcherProps) {
  const handleToggle = () => {
    const newLocale: Locale = currentLocale === 'en' ? 'ar' : 'en';
    onLocaleChange(newLocale);
    console.log(`Language switched to ${newLocale}`);
  };

  return (
    <Button
      variant="ghost"
      size="sm"
      onClick={handleToggle}
      className="gap-2 min-w-[4rem]"
      data-testid="button-language-toggle"
    >
      <Globe className="h-4 w-4" />
      <span className="font-medium text-sm">{toggleLabel}</span>
    </Button>
  );
}