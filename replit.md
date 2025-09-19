# SaveMyCareer.ai - Career Transformation Platform

## Overview

SaveMyCareer.ai is a modern web application designed to help professionals transform their careers by becoming "super employees" who can handle the work of entire teams. The platform focuses on preparing users for the future job market through comprehensive skill development and training programs. The application features a bilingual interface (English/Arabic) with a modern, professional design inspired by productivity platforms like Linear and Notion.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
The client-side application is built with React 18 using TypeScript and follows a component-based architecture. The UI framework leverages Radix UI components with shadcn/ui styling system, providing a consistent and accessible design system. The application uses Wouter for lightweight client-side routing and TanStack Query for state management and API data fetching.

**Key Frontend Decisions:**
- **Vite Build System**: Chosen for fast development builds and modern ES module support
- **Tailwind CSS**: Provides utility-first styling with custom design tokens for consistent theming
- **Component Library**: Radix UI primitives ensure accessibility compliance while shadcn/ui provides pre-styled components
- **Internationalization**: Custom i18n implementation supports English and Arabic with RTL layout support
- **Theme System**: Dark/light mode toggle with CSS custom properties for consistent theming

### Backend Architecture
The server uses Express.js with TypeScript in ESM format, providing a RESTful API architecture. The application implements a simple storage abstraction pattern that currently uses in-memory storage but is designed to be easily replaced with a database implementation.

**Key Backend Decisions:**
- **Express.js**: Chosen for simplicity and extensive ecosystem support
- **Rate Limiting**: Implements protection against spam submissions on the waitlist endpoint
- **Validation**: Uses Zod schemas for runtime type validation and data sanitization
- **Storage Abstraction**: Interface-based design allows easy migration from memory to database storage

### Database Design
The application uses Drizzle ORM with PostgreSQL support configured through Neon Database. The current schema is minimal, focusing on user management with plans for expansion.

**Current Schema:**
- **Users Table**: Basic user authentication with username/password fields
- **Migration System**: Drizzle-kit handles schema migrations and database synchronization

### Component System
The application follows a modular component architecture with clear separation of concerns:

**Page Components**: Handle routing and data fetching orchestration
**Feature Components**: Implement specific business logic (Hero, Mission, Waitlist sections)
**UI Components**: Reusable design system components based on Radix primitives
**Layout Components**: Navigation, Footer, and structural elements

### Styling and Design System
The design system implements a sophisticated theming approach with CSS custom properties supporting both light and dark modes. The color palette uses HSL values for better color manipulation and includes Arabic typography support.

**Design Principles:**
- **Reference-Based Design**: Inspired by modern SaaS platforms for professional credibility
- **Accessibility-First**: All interactive elements follow WCAG guidelines
- **Responsive Design**: Mobile-first approach with desktop enhancements
- **Typography**: Inter font family with Arabic web font fallbacks

## External Dependencies

### Core Framework Dependencies
- **React 18**: Frontend framework with concurrent features
- **Express.js**: Node.js web application framework
- **TypeScript**: Static type checking for both client and server
- **Vite**: Modern build tool and development server

### Database and ORM
- **Drizzle ORM**: Type-safe database toolkit
- **@neondatabase/serverless**: Neon PostgreSQL serverless database driver
- **Drizzle-kit**: Migration and introspection tools

### UI and Styling
- **Tailwind CSS**: Utility-first CSS framework
- **Radix UI**: Unstyled, accessible UI primitives
- **Lucide React**: Icon library for consistent iconography
- **Class Variance Authority**: Utility for managing component variants

### Data Management
- **TanStack Query**: Server state management and data fetching
- **React Hook Form**: Form management with validation
- **Zod**: Runtime type validation and schema parsing

### Development and Build Tools
- **PostCSS**: CSS processing with Tailwind integration
- **ESBuild**: Fast JavaScript bundler for production builds
- **TSX**: TypeScript execution for development server

### Internationalization
- **@formatjs/intl-localematcher**: Locale matching utilities
- **Custom i18n system**: Handles English/Arabic translations with RTL support

### Additional Utilities
- **Date-fns**: Date manipulation and formatting
- **Clsx & Tailwind-merge**: Conditional CSS class utilities
- **Nanoid**: Secure URL-friendly unique ID generation
- **Express-rate-limit**: API rate limiting middleware

The application is designed to scale from the current waitlist-focused MVP to a full-featured career development platform while maintaining clean architecture principles and developer experience.