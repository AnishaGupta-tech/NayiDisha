# Overview

NayiDisha is a web application designed to empower women (housewives and informal workers) by mapping their skills to income opportunities. The app provides skill assessment, career suggestions, opportunity discovery, and educational resources to help women achieve financial independence. Built as a full-stack application with a React frontend and Express backend, it includes features for user onboarding, personalized dashboards, local opportunities, and comprehensive toolkits for different career paths.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React with TypeScript using Vite as the build tool
- **Styling**: TailwindCSS with shadcn/ui component library for consistent UI design
- **State Management**: React Query (@tanstack/react-query) for server state management and caching
- **Routing**: Wouter for client-side routing
- **Forms**: React Hook Form with Zod validation for type-safe form handling
- **Speech Integration**: Web Speech API for voice input capabilities during onboarding

## Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules
- **Data Layer**: In-memory storage with planned PostgreSQL integration using Drizzle ORM
- **API Design**: RESTful API structure with proper error handling middleware
- **Development Tools**: Hot module replacement via Vite integration in development

## Data Storage Strategy
- **Current Implementation**: Memory-based storage using Maps for rapid prototyping
- **Database Schema**: Defined using Drizzle ORM with PostgreSQL dialect
- **Tables**: Users, opportunities, career suggestions, and resources with proper relationships
- **Migration System**: Drizzle Kit for schema management and database migrations

## Key Features
- **Skill Mapping**: Free-text and voice input for skill assessment with automated career suggestion generation
- **Opportunity Discovery**: Location-based job matching with verified opportunities
- **Community Network**: Mock data showing nearby women and their skills for networking
- **Resource Toolkit**: Career-specific resources including videos, downloads, and guides
- **Progressive Enhancement**: Mobile-first responsive design with voice input fallback

## Business Logic
- **Career Matching Algorithm**: Rule-based system mapping skills to career opportunities (cooking → tiffin service, teaching → tutoring, etc.)
- **Mock Data Integration**: Comprehensive seed data for opportunities, resources, and community members
- **User Journey**: Linear onboarding flow from skill assessment to dashboard with personalized recommendations

## Development Environment
- **Replit Integration**: Configured with Replit-specific plugins for development banner and error handling
- **TypeScript Configuration**: Strict mode enabled with path mapping for clean imports
- **Build Process**: Dual build system for client (Vite) and server (esbuild) with production optimization

# External Dependencies

## Database Integration
- **Neon Database**: Serverless PostgreSQL with connection pooling (@neondatabase/serverless)
- **Drizzle ORM**: Type-safe database operations with schema validation
- **Connection Management**: Environment-based database URL configuration

## UI Component System
- **Radix UI**: Headless component primitives for accessibility and customization
- **Styling Libraries**: TailwindCSS with class-variance-authority for component variants
- **Icon System**: Lucide React for consistent iconography

## Development Tools
- **Form Management**: React Hook Form with Zod resolvers for validation
- **Date Utilities**: date-fns for date manipulation
- **Speech Recognition**: Native Web Speech API integration for voice input
- **Error Handling**: Toast notifications system for user feedback

## Build and Deployment
- **Asset Processing**: PostCSS with Autoprefixer for CSS optimization
- **Bundle Analysis**: ESBuild for server-side bundling
- **Development Server**: Vite with hot module replacement and middleware integration