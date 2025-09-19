import { useState, useEffect } from "react";
import { Switch, Route, useLocation } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "@/components/ThemeProvider";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Home from "@/pages/Home";
import About from "@/pages/About";
import { messages } from "@/lib/messages";
import { type Locale } from "@/lib/i18n";
import NotFound from "@/pages/not-found";

function App() {
  const [location, setLocation] = useLocation();
  const [locale, setLocale] = useState<Locale>(() => {
    // Initialize from localStorage if available
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('preferred-locale');
      return (saved as Locale) || 'en';
    }
    return 'en';
  });

  // Save locale preference and set document direction
  useEffect(() => {
    localStorage.setItem('preferred-locale', locale);
    document.documentElement.dir = locale === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = locale;
  }, [locale]);

  // Force dark theme on first load
  useEffect(() => {
    // Force dark theme by setting it in localStorage
    localStorage.setItem('theme', 'dark');
    document.documentElement.classList.remove('light');
    document.documentElement.classList.add('dark');
  }, []);

  const handleNavigate = (path: string) => {
    setLocation(path);
    console.log(`Navigating to ${path}`);
  };

  const handleJoinWaitlist = () => {
    console.log('Join waitlist clicked from nav');
    // Navigate to home page and scroll to waitlist
    if (location !== '/') {
      setLocation('/');
      // Wait for navigation then scroll
      setTimeout(() => {
        document.getElementById('waitlist')?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } else {
      document.getElementById('waitlist')?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleWaitlistSubmit = async (data: any) => {
    try {
      const response = await fetch('/api/waitlist', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });
      
      const result = await response.json();
      
      if (!response.ok) {
        throw new Error(result.error || 'Failed to submit waitlist form');
      }
      
      console.log('Waitlist submission successful:', result);
      return result;
    } catch (error) {
      console.error('Waitlist submission failed:', error);
      throw error;
    }
  };

  const currentMessages = messages[locale];

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <ThemeProvider defaultTheme="dark">
          <div className="min-h-screen bg-background text-foreground" dir={locale === 'ar' ? 'rtl' : 'ltr'}>
            <Navigation
              messages={currentMessages}
              locale={locale}
              onLocaleChange={setLocale}
              onNavigate={handleNavigate}
              currentPath={location}
              onJoinWaitlist={handleJoinWaitlist}
            />
            
            <Switch>
              <Route path="/">
                <Home
                  messages={currentMessages}
                  locale={locale}
                  onJoinWaitlist={handleJoinWaitlist}
                  onWaitlistSubmit={handleWaitlistSubmit}
                />
              </Route>
              <Route path="/about">
                <About
                  messages={currentMessages}
                  locale={locale}
                />
              </Route>
              <Route>
                <NotFound />
              </Route>
            </Switch>
            
            <Footer
              messages={currentMessages}
              locale={locale}
            />
          </div>
          <Toaster />
        </ThemeProvider>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
