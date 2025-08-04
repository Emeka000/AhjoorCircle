# Overview

Ahjoor is a decentralized savings circle application built on a full-stack web architecture. The platform enables users to create and participate in savings circles (called "tontines" or "susu" in various cultures), where members contribute regularly to a shared pool and take turns receiving payouts. The application provides wallet integration for cryptocurrency-based savings, community-driven financial planning, and transparent circle management.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript in strict mode
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: TanStack Query (React Query) for server state management
- **UI Framework**: Radix UI primitives with shadcn/ui components
- **Styling**: Tailwind CSS with custom design system featuring dark mode support
- **Build Tool**: Vite with custom configuration for development and production builds

## Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules
- **API Design**: RESTful API structure with route-based organization
- **Development Server**: Custom Vite integration for hot module replacement
- **Error Handling**: Centralized error middleware with status code management

## Data Storage Solutions
- **ORM**: Drizzle ORM for type-safe database operations
- **Database**: PostgreSQL with Neon serverless database integration
- **Schema Management**: Centralized schema definitions in shared directory
- **Development Storage**: In-memory storage implementation for development/testing
- **Migrations**: Drizzle Kit for database schema migrations

## Key Domain Models
- **Users**: Wallet address-based authentication with balance tracking
- **Circles**: Savings groups with contribution schedules and member limits
- **Circle Members**: Join relationships with position tracking for payout order
- **Contributions**: Individual payments to circles with transaction history
- **Payouts**: Distribution records for circle completions

## Authentication and Authorization
- **Wallet Integration**: Ethereum address-based user identification
- **Session Management**: Express sessions with PostgreSQL session store
- **No Traditional Auth**: Uses crypto wallet signatures for user verification

## External Dependencies
- **Database**: Neon PostgreSQL serverless database
- **UI Components**: Extensive Radix UI component library
- **Development Tools**: Replit-specific tooling for cloud development
- **Styling**: Comprehensive Tailwind CSS with custom design tokens
- **Form Handling**: React Hook Form with Zod validation schemas
- **Date Management**: date-fns for date formatting and calculations

The application follows a monorepo structure with clear separation between client, server, and shared code, enabling type safety across the full stack while maintaining modularity and scalability.