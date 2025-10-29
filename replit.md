# 2AMOVIES - Movie Streaming Platform

## Overview

2AMOVIES is a Next.js-based movie streaming web application that provides users access to movies and TV series. The application features user authentication (registration and login), a content discovery dashboard, and a responsive UI built with modern web technologies. The project uses Next.js 15 with the Pages Router architecture, React 19, and Tailwind CSS 4 for styling.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework Choice: Next.js 15 with Pages Router**
- **Problem**: Need for a performant, SEO-friendly web application with server-side rendering capabilities
- **Solution**: Next.js Pages Router provides file-based routing, built-in API routes, and SSR/SSG capabilities
- **Rationale**: Pages Router offers a straightforward routing pattern where files in `src/pages/` automatically become routes. This approach is ideal for content-heavy applications like streaming platforms.
- **Pros**: Simple routing convention, built-in API routes, excellent performance with Turbopack bundler
- **Cons**: Newer App Router might offer better streaming features, but Pages Router is more stable and well-documented

**UI Framework: React 19**
- **Problem**: Need for interactive, component-based UI development
- **Solution**: React 19 with functional components and hooks
- **Rationale**: React's component model allows for reusable UI elements and efficient state management. The application uses client-side components (marked with "use client") for interactive features.
- **Key Pattern**: Client-side rendering for authentication flows and user interactions

**Styling: Tailwind CSS 4**
- **Problem**: Need for rapid UI development with consistent design
- **Solution**: Utility-first CSS framework with custom CSS variables for theming
- **Rationale**: Tailwind enables quick prototyping while maintaining design consistency. Custom properties in `globals.css` provide theme customization with dark mode support.
- **Features**: 
  - CSS custom properties for theme variables (`--background`, `--foreground`)
  - Automatic dark mode detection via `prefers-color-scheme`
  - PostCSS integration for processing

### Authentication & State Management

**Authentication Strategy: Client-Side LocalStorage**
- **Problem**: Need for user registration and login functionality
- **Solution**: Browser LocalStorage for user data persistence
- **Current Implementation**: 
  - User credentials stored in `localStorage` under "users" key
  - Active session stored under "authUser" key
  - Password stored in plain text (security concern)
- **Pros**: Simple implementation, no backend required initially, works offline
- **Cons**: Not secure for production, data persists only in browser, no server-side validation
- **Production Considerations**: This should be replaced with server-side authentication, encrypted password storage, and session tokens/JWT

**State Management: React useState**
- **Problem**: Managing form inputs and error states
- **Solution**: Local component state using React hooks
- **Rationale**: Simple forms don't require complex state management libraries
- **Pattern**: Each form component manages its own state independently

### Routing & Navigation

**Client-Side Navigation: Next.js Router**
- **Problem**: Need for programmatic navigation after authentication
- **Solution**: `useRouter` hook from `next/router`
- **Usage**: Redirects after successful login/registration to `/dashboard`
- **Pattern**: Push-based navigation for post-authentication flows

**Route Structure**:
- `/` - Login page (index.js)
- `/register` - User registration
- `/dashboard` - Main content browsing interface
- `/api/hello` - Example API endpoint

### Page Architecture

**Login Page (`index.js`)**
- Form validation with error messaging
- Email/password authentication against localStorage
- Automatic redirect to dashboard on success
- Error handling for invalid credentials

**Registration Page (`register.js`)**
- Multi-field form (name, email, password, confirmation)
- Password matching validation
- Duplicate email detection
- Auto-login after successful registration

**Dashboard (`dashboard.js`)**
- Content discovery interface
- Navigation bar with search functionality
- Social sharing metrics display
- Genre/category browsing links

### Development Configuration

**Turbopack Integration**
- **Problem**: Fast development builds and hot module replacement
- **Solution**: Turbopack bundler (Next.js's Rust-based bundler)
- **Configuration**: Enabled via `--turbopack` flag in dev and build scripts
- **Benefits**: Significantly faster build times compared to Webpack

**Custom Server Configuration**
- Port: 5000 (instead of default 3000)
- Host: 0.0.0.0 (allows external connections, important for containerized/remote environments)

**Path Aliases**
- `@/*` maps to `./src/*` for cleaner imports
- Configured in `jsconfig.json`

### Styling System

**Theme Architecture**
- CSS custom properties for theming
- Inline theme definition using `@theme inline` directive
- Responsive dark/light mode based on system preferences
- Variables: background, foreground, font families (Geist Sans, Geist Mono)

**Component Styling Pattern**
- Utility classes for layout and spacing
- Custom class names for semantic components (`.page`, `.card`, `.nav`, etc.)
- Mix of Tailwind utilities and custom CSS classes

## External Dependencies

### Core Framework Dependencies

**Next.js 15.5.4**
- Purpose: React framework for production
- Features Used: Pages Router, API Routes, File-based routing, Turbopack
- Configuration: Custom server port (5000), Turbopack bundler

**React 19.1.0 & React DOM 19.1.0**
- Purpose: UI library for component-based development
- Features Used: Functional components, hooks (useState, useRouter)

### Development Dependencies

**Tailwind CSS 4 & @tailwindcss/postcss**
- Purpose: Utility-first CSS framework
- Integration: PostCSS plugin for processing Tailwind directives
- Custom Configuration: Theme variables in globals.css

**ESLint 9 & eslint-config-next**
- Purpose: Code quality and consistency
- Configuration: Next.js recommended ESLint rules

**@eslint/eslintrc 3**
- Purpose: ESLint configuration compatibility

### Browser APIs Used

**LocalStorage API**
- Purpose: Client-side data persistence
- Data Stored: User credentials ("users"), active session ("authUser")
- Security Note: Not suitable for production without encryption and server-side validation

### Missing/Recommended Dependencies

The current implementation lacks several production-ready features:

**Authentication & Security** (Recommended additions):
- bcrypt or similar for password hashing
- jsonwebtoken for session management
- HTTP-only cookies for token storage

**Database** (For production):
- Currently uses localStorage
- Recommended: PostgreSQL with Drizzle ORM or similar
- Would enable server-side user management and data persistence

**API Client** (If external APIs needed):
- axios or fetch for HTTP requests
- Would be needed for movie/TV show data from external sources (TMDB, OMDB, etc.)

**Form Management** (Optional enhancement):
- react-hook-form for complex form validation
- zod for schema validation