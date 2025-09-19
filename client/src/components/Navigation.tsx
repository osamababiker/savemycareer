import { Button } from "@/components/ui/button";
import { useState } from "react";
import { type Locale } from "@/lib/i18n";
import { type Messages } from "@/lib/messages";
import LanguageSwitcher from "./LanguageSwitcher";
import ThemeToggle from "./ThemeToggle";
import { Menu, X, Globe2 } from "lucide-react";

interface NavigationProps {
  messages: Messages;
  locale: Locale;
  onLocaleChange: (locale: Locale) => void;
  onNavigate: (path: string) => void;
  currentPath: string;
  onJoinWaitlist?: () => void;
}

export default function Navigation({ messages, locale, onLocaleChange, onNavigate, currentPath, onJoinWaitlist }: NavigationProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems: { label: string; path: string }[] = [];

  const handleNavigate = (path: string) => {
    onNavigate(path);
    setIsMobileMenuOpen(false);
    console.log(`Navigated to ${path}`);
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
    console.log(`Mobile menu ${!isMobileMenuOpen ? 'opened' : 'closed'}`);
  };

  return (
    <nav className={`py-4 ${locale === 'ar' ? 'font-arabic' : ''}`} dir={locale === 'ar' ? 'rtl' : 'ltr'}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex-shrink-0">
            <button 
              onClick={() => handleNavigate("/")}
              className="text-xl font-bold text-primary hover-elevate active-elevate-2 px-2 py-1 rounded-md"
              data-testid="link-home"
            >
              SaveMyCareer.ai
            </button>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:block">
            <div className="flex items-center gap-6">
              {navItems.map((item) => (
                <button
                  key={item.path}
                  onClick={() => handleNavigate(item.path)}
                  className={`font-medium transition-colors hover-elevate active-elevate-2 px-3 py-2 rounded-md ${
                    currentPath === item.path 
                      ? "text-primary" 
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                  data-testid={`link-${item.path.slice(1) || 'home'}`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center gap-2">
            <LanguageSwitcher
              currentLocale={locale}
              onLocaleChange={onLocaleChange}
              toggleLabel={messages.nav.toggleLanguage}
            />
            <ThemeToggle />
            <Button 
              onClick={() => {
                if (onJoinWaitlist) {
                  onJoinWaitlist();
                } else {
                  // Fallback navigation to home with waitlist scroll
                  if (currentPath !== '/') {
                    onNavigate('/');
                    setTimeout(() => {
                      document.getElementById('waitlist')?.scrollIntoView({ behavior: 'smooth' });
                    }, 100);
                  } else {
                    document.getElementById('waitlist')?.scrollIntoView({ behavior: 'smooth' });
                  }
                }
              }}
              data-testid="button-join-waitlist-nav"
            >
              {messages.nav.joinWaitlist}
            </Button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center gap-2">
            <ThemeToggle />
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleMobileMenu}
              data-testid="button-mobile-menu"
            >
              {isMobileMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="md:hidden">
            <div className="border-t px-2 pt-2 pb-3 space-y-1">
              {navItems.map((item) => (
                <button
                  key={item.path}
                  onClick={() => handleNavigate(item.path)}
                  className={`block w-full text-left px-3 py-2 rounded-md font-medium transition-colors hover-elevate active-elevate-2 ${
                    currentPath === item.path 
                      ? "text-primary bg-primary/10" 
                      : "text-muted-foreground hover:text-foreground hover:bg-accent"
                  }`}
                  data-testid={`mobile-link-${item.path.slice(1) || 'home'}`}
                >
                  {item.label}
                </button>
              ))}
              <div className="flex items-center justify-between px-3 py-2">
                <LanguageSwitcher
                  currentLocale={locale}
                  onLocaleChange={onLocaleChange}
                  toggleLabel={messages.nav.toggleLanguage}
                />
                <Button 
                  onClick={() => {
                    if (onJoinWaitlist) {
                      onJoinWaitlist();
                    } else {
                      // Fallback navigation
                      if (currentPath !== '/') {
                        onNavigate('/');
                        setTimeout(() => {
                          document.getElementById('waitlist')?.scrollIntoView({ behavior: 'smooth' });
                        }, 100);
                      } else {
                        document.getElementById('waitlist')?.scrollIntoView({ behavior: 'smooth' });
                      }
                    }
                    setIsMobileMenuOpen(false);
                  }}
                  size="sm"
                  data-testid="button-join-waitlist-mobile"
                >
                  {messages.nav.joinWaitlist}
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}