# Gondo Valley Fruits Ltd - Marketing Website

## Overview

This is a marketing website for Gondo Valley Fruits Ltd, a premium organic fruit export farm located in Muranga, Kenya. The website showcases their sustainable farming practices, product offerings (passion fruits, avocados, apples, bananas, and vegetables), and the story of the valley's natural beauty. Built as a single-page application with smooth scrolling sections, the site emphasizes authenticity, sustainability, and export quality to attract B2B clients.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Stack

**Framework**: React 18 with TypeScript, using Vite as the build tool and development server.

**Routing**: Wouter for lightweight client-side routing (currently only Home and NotFound pages).

**UI Component Library**: Shadcn/ui (New York style variant) built on top of Radix UI primitives. Components follow a consistent design system with Tailwind CSS for styling.

**State Management**: TanStack React Query (v5) for server state management and data fetching.

**Styling Approach**: 
- Tailwind CSS with custom theme configuration
- CSS variables for consistent theming (light mode with earth-conscious green/natural color palette)
- Component-level styling using className composition with `cn()` utility
- Mobile-first responsive design

**Design System**:
- Typography: Montserrat/Inter-based font stack
- Primary color: Green (#142 65% 35%) for organic/sustainable branding
- Spacing follows Tailwind's 4-point grid system
- Custom shadow utilities for elevation effects

### Backend Stack

**Runtime**: Node.js with Express.js server

**Language**: TypeScript throughout (strict mode enabled)

**Development**: Uses `tsx` for running TypeScript directly in development mode

**Build Process**: 
- Frontend: Vite builds to `dist/public`
- Backend: esbuild bundles server to `dist/index.js` as ESM module

### Database Architecture

**ORM**: Drizzle ORM configured for PostgreSQL

**Database**: Neon Database (serverless PostgreSQL) via `@neondatabase/serverless`

**Schema Location**: `shared/schema.ts` - currently defines a basic users table with UUID primary keys

**Migrations**: Drizzle Kit handles schema migrations in `./migrations` directory

**Session Storage**: `connect-pg-simple` for PostgreSQL-backed session store (dependency present but not yet implemented)

**Note**: The application currently uses an in-memory storage implementation (`MemStorage` class) for development. The Drizzle/PostgreSQL setup is configured but not yet actively used - production deployment would require switching from `MemStorage` to a Drizzle-based storage adapter.

### Application Structure

**Monorepo Organization**:
- `/client` - Frontend React application
- `/server` - Express backend
- `/shared` - Shared TypeScript types and schemas
- `/attached_assets` - Images and static assets

**Key Architectural Decisions**:

1. **Single Page Application**: All content loads on one scrollable page (`/`) with smooth-scroll navigation between sections (Hero, About, Products, Sustainability, Visionary, Contact, Footer).

2. **Component Organization**: Page components (`client/src/components/*.tsx`) are self-contained sections with corresponding example files in `client/src/components/examples/` for development/testing.

3. **Asset Management**: Vite configured with `@assets` alias pointing to `attached_assets/` for centralized image management. Product images include both uploaded photos and AI-generated product shots.

4. **Form Handling**: React Hook Form with Zod validation (via `@hookform/resolvers`) ready for contact form implementation.

5. **API Routes**: Express routes prefixed with `/api` (structure exists in `server/routes.ts` but no routes currently implemented).

6. **Development Tools**: Replit-specific plugins for error overlay, cartographer, and dev banner in development mode.

### Design Philosophy

The application follows reference-based design inspired by premium organic brands (Patagonia, Whole Foods), emphasizing:
- Natural, earthy aesthetics with sustainability focus
- Professional credibility for B2B export clients
- Authentic storytelling about the valley's location and heritage
- Mobile-first responsive design with generous spacing

## External Dependencies

### UI & Styling
- **Radix UI**: Complete suite of headless UI components (@radix-ui/react-*)
- **Tailwind CSS**: Utility-first CSS framework with PostCSS
- **class-variance-authority**: Type-safe variant handling for components
- **cmdk**: Command palette component
- **embla-carousel-react**: Carousel/slider functionality

### Data & Forms
- **TanStack React Query**: Server state management
- **React Hook Form**: Form state management
- **Zod**: Schema validation
- **drizzle-zod**: Drizzle ORM + Zod integration

### Database & Backend
- **Neon Database**: Serverless PostgreSQL provider
- **Drizzle ORM**: Type-safe SQL ORM
- **connect-pg-simple**: PostgreSQL session store for Express
- **Express.js**: Web application framework

### Development Tools
- **Vite**: Build tool and dev server
- **esbuild**: JavaScript bundler for production builds
- **tsx**: TypeScript execution for development
- **Wouter**: Minimal routing library
- **date-fns**: Date manipulation utilities

### Replit Integration
- `@replit/vite-plugin-runtime-error-modal`: Error overlay in development
- `@replit/vite-plugin-cartographer`: Development tooling
- `@replit/vite-plugin-dev-banner`: Development environment banner