# 2AWatchList - Movie Watchlist Platform

## Overview

2AWatchList is a Next.js-based movie watchlist application that allows users to search for movies, save them to their personal watchlist, and track their ratings. The application features secure user authentication with JWT tokens, PostgreSQL database integration, TMDB API for movie data, and a minimalistic, aesthetic UI with smooth Framer Motion animations. The project uses Next.js 15 with the Pages Router architecture, React 19, and Tailwind CSS 4 for styling.

## Recent Changes (November 17, 2025)

### Phase 1: Core Platform Transformation
- **Complete Rebrand**: Transformed from 2AMOVIES (movie streaming) to 2AWatchList (movie tracking/watchlist)
- **Database Integration**: Migrated from localStorage to PostgreSQL with Drizzle ORM
- **Secure Authentication**: Implemented bcrypt password hashing and JWT-based session management
- **TMDB API Integration**: Added movie search functionality using The Movie Database API
- **Redesigned UI**: Created minimalistic, aesthetic design inspired by JustWatch
- **Smooth Animations**: Integrated Framer Motion for polished transitions and interactions

### Phase 2: UI/UX Enhancement & Feature Completion (November 17, 2025)
- **Complete UI Redesign**: 
  - Redesigned login page with modern glass-morphism effects and smooth Framer Motion animations
  - Redesigned register page to match login aesthetic
  - Enhanced dashboard navigation with gradient brand logo and improved layout
  - Added search icon and improved search bar UX
  - Implemented loading states with animated text
  - Added empty state designs with custom icons
- **Watchlist Management**:
  - Implemented DELETE endpoint with proper ownership validation
  - Added remove button to watchlist cards with red accent styling
  - Proper ID validation preventing NaN errors
  - Database null checks preventing crashes when database is unavailable
- **Robustness Improvements**:
  - Made database connection optional (graceful degradation when DATABASE_URL is empty)
  - Added null database checks to all API routes (returns 503 when unavailable)
  - Proper error handling and validation across all endpoints

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework Choice: Next.js 15 with Pages Router**
- **Problem**: Need for a performant, SEO-friendly web application with server-side rendering capabilities
- **Solution**: Next.js Pages Router provides file-based routing, built-in API routes, and SSR/SSG capabilities
- **Rationale**: Pages Router offers a straightforward routing pattern where files in `src/pages/` automatically become routes
- **Pros**: Simple routing convention, built-in API routes, excellent performance with Turbopack bundler
- **Cons**: Newer App Router might offer better streaming features, but Pages Router is more stable and well-documented

**UI Framework: React 19**
- **Problem**: Need for interactive, component-based UI development
- **Solution**: React 19 with functional components and hooks
- **Rationale**: React's component model allows for reusable UI elements and efficient state management
- **Key Pattern**: Client-side rendering for interactive features, server-side API routes for data fetching

**Styling: Tailwind CSS 4 + Framer Motion**
- **Problem**: Need for rapid UI development with consistent design and smooth animations
- **Solution**: Utility-first CSS framework with Framer Motion for animations
- **Rationale**: Tailwind enables quick prototyping while Framer Motion provides production-quality animations
- **Features**: 
  - Minimalistic dark theme with gradient accents
  - Smooth hover effects and page transitions
  - Responsive grid layout for movie cards
  - Staggered animations for list items

### Authentication & Security

**Authentication Strategy: JWT + HTTP-Only Cookies**
- **Problem**: Need for secure user authentication and session management
- **Solution**: Server-side JWT tokens stored in HTTP-only cookies
- **Implementation**: 
  - Passwords hashed with bcrypt (10 salt rounds)
  - JWT tokens with 7-day expiration
  - HTTP-only cookies prevent XSS attacks
  - Server-side verification on all protected endpoints
- **Pros**: Secure, scalable, prevents common web vulnerabilities
- **Pattern**: All watchlist operations require valid JWT authentication

**Password Security**
- Passwords hashed with bcryptjs before storage
- Minimum 6-character requirement
- Plain-text passwords never stored or logged
- Secure comparison using bcrypt.compare()

**Session Management**
- JWT secret key (should be set via environment variable in production)
- Tokens include userId and email claims
- Automatic cookie expiration after 7 days
- Protected API routes verify tokens on every request

### Database Architecture

**PostgreSQL with Drizzle ORM**
- **Problem**: Need for reliable, relational data storage
- **Solution**: PostgreSQL database with Neon serverless driver and Drizzle ORM
- **Rationale**: PostgreSQL provides robust data integrity, and Drizzle offers type-safe database queries

**Schema Design**:

```typescript
// Users table
users {
  id: serial (primary key)
  name: text (required)
  email: text (required, unique)
  password: text (required, hashed)
  createdAt: timestamp (default now)
}

// Watchlist items table
watchlistItems {
  id: serial (primary key)
  userId: integer (foreign key to users, cascade delete)
  movieId: integer (TMDB movie ID)
  title: text (movie title)
  posterPath: text (nullable, TMDB poster path)
  releaseDate: text (nullable)
  rating: integer (nullable, 0-100 scale)
  watched: boolean (default false)
  notes: text (nullable)
  addedAt: timestamp (default now)
}
```

**Relations**:
- One user has many watchlist items
- Cascade delete: removing user removes all their watchlist items
- Enforced at database level for data integrity

### API Architecture

**Authentication Endpoints**
- `POST /api/auth/register` - Create new user account with hashed password
- `POST /api/auth/login` - Authenticate user and issue JWT cookie

**Watchlist Endpoints** (Protected)
- `GET /api/watchlist` - Fetch authenticated user's watchlist
- `POST /api/watchlist` - Add movie to authenticated user's watchlist
- `DELETE /api/watchlist?id={itemId}` - Remove item from authenticated user's watchlist (validates ownership)

**Movie Search Endpoints**
- `GET /api/movies/search?query=...` - Search movies via TMDB API
- `GET /api/movies/[id]` - Get detailed movie information

**Security Pattern**:
All watchlist endpoints use `verifyAuth()` middleware to:
1. Extract JWT from HTTP-only cookie
2. Verify token signature
3. Extract userId from token
4. Use userId for database queries (prevents unauthorized access)

**Error Handling**:
All API routes include proper error handling:
- Returns 503 when database is unavailable
- Validates input parameters (DELETE validates ID is numeric)
- Returns appropriate status codes (400/404/500)

### External API Integration

**TMDB (The Movie Database) API**
- **Purpose**: Fetch movie data, posters, ratings, and metadata
- **Configuration**: API key stored in environment variable `TMDB_API_KEY`
- **Endpoints Used**:
  - Search: `https://api.themoviedb.org/3/search/movie`
  - Details: `https://api.themoviedb.org/3/movie/{id}`
- **Image CDN**: `https://image.tmdb.org/t/p/w342/{posterPath}`

### Routing & Navigation

**Route Structure**:
- `/` - Login page with "Welcome to 2AWatchList"
- `/register` - User registration page
- `/dashboard` - Main app: search movies + view watchlist
- `/api/auth/login` - Login endpoint
- `/api/auth/register` - Registration endpoint
- `/api/watchlist` - Watchlist CRUD endpoint
- `/api/movies/search` - Movie search endpoint
- `/api/movies/[id]` - Movie details endpoint

**Protected Routes**:
- Dashboard requires authentication (client-side check redirects to login)
- API routes enforce server-side JWT verification

### UI/UX Design Philosophy

**Minimalistic Aesthetic**
- Dark background (#0a0f1e) with subtle gradient overlays
- Clean card-based layouts with subtle borders
- Generous white space for breathing room
- Gradient text for brand elements (cyan to purple)
- Professional typography with system font stack

**Smooth Animations (Framer Motion)**
- Nav bar slides down on page load
- Search bar scales in with delay
- Movie cards fade in with staggered delays
- Hover effects: cards lift and scale slightly
- Button interactions: scale on hover/tap
- Grid items animate in sequence (50ms delay per item)

**Responsive Design**
- Grid layout adapts from 4 columns (desktop) to 2 (mobile)
- Search bar shrinks on mobile
- Sticky navigation bar with backdrop blur
- Touch-friendly button sizes

## External Dependencies

### Core Framework Dependencies

**Next.js 15.5.4**
- Purpose: React framework for production
- Features Used: Pages Router, API Routes, File-based routing, Turbopack

**React 19.1.0 & React DOM 19.1.0**
- Purpose: UI library for component-based development
- Features Used: Functional components, hooks (useState, useEffect, useRouter)

### Database Dependencies

**@neondatabase/serverless 1.0.2**
- Purpose: PostgreSQL driver for serverless environments
- Usage: WebSocket-based connections to Neon database

**drizzle-orm 0.44.7**
- Purpose: Type-safe ORM for database queries
- Usage: Schema definition, queries, migrations

**drizzle-kit 0.31.7**
- Purpose: Database migration toolkit
- Usage: Schema push, migration management

**ws**
- Purpose: WebSocket library for Neon connections
- Usage: Required by @neondatabase/serverless

### Authentication Dependencies

**bcryptjs**
- Purpose: Password hashing
- Usage: Hash passwords on registration, verify on login

**jsonwebtoken**
- Purpose: JWT token creation and verification
- Usage: Generate auth tokens, verify protected endpoints

**cookie**
- Purpose: Cookie parsing and serialization
- Usage: Set HTTP-only auth cookies, parse incoming cookies

### Styling Dependencies

**Tailwind CSS 4 & @tailwindcss/postcss**
- Purpose: Utility-first CSS framework
- Integration: PostCSS plugin for processing Tailwind directives

**Framer Motion**
- Purpose: Animation library
- Usage: Page transitions, hover effects, staggered animations

### Development Dependencies

**ESLint 9 & eslint-config-next**
- Purpose: Code quality and consistency
- Configuration: Next.js recommended ESLint rules

**@eslint/eslintrc 3**
- Purpose: ESLint configuration compatibility

### External APIs

**TMDB API (themoviedb.org)**
- Purpose: Movie data, search, posters, ratings
- Authentication: API key (v3 auth)
- Rate Limits: Free tier with reasonable limits

## Development Configuration

**Turbopack Integration**
- Enabled via `--turbopack` flag in dev and build scripts
- Benefits: Significantly faster build times compared to Webpack

**Custom Server Configuration**
- Port: 5000 (required for Replit environment)
- Host: 0.0.0.0 (allows external connections)

**Path Aliases**
- `@/*` maps to `./src/*`
- `@shared/*` maps to `./shared/*`
- `@server/*` maps to `./server/*`

**Database Scripts**
- `npm run db:push` - Push schema changes to database

## Security Best Practices

1. **Password Storage**: Bcrypt hashing with salt rounds
2. **Session Management**: HTTP-only cookies prevent XSS
3. **API Protection**: JWT verification on all protected endpoints
4. **User Isolation**: Database queries scoped to authenticated user
5. **Environment Variables**: Sensitive keys stored securely
6. **Input Validation**: Required fields checked on all endpoints

## Future Enhancements

Potential improvements:
- ✅ ~~Add DELETE endpoint for removing watchlist items~~ (Completed Nov 17, 2025)
- Implement "watched" status toggle
- Add user notes/reviews for movies
- Filter and sort watchlist (by date, rating, watched status)
- Add movie details modal with full cast/crew
- Implement password reset flow
- Add email verification
- Social features (share watchlists, follow users)
- Add automated tests for API endpoints
- Implement pagination for large watchlists
- Add movie recommendations based on watchlist
