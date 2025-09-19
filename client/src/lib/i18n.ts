// Simple routing configuration for our demo
export const routing = {
  locales: ['en', 'ar'] as const,
  defaultLocale: 'en' as const,
  pathnames: {
    '/': '/',
    '/about': {
      en: '/about',
      ar: '/حول'
    }
  }
};

export const locales = ['en', 'ar'] as const;
export type Locale = (typeof locales)[number];
export type { Messages } from './messages';