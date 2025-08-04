# Overview

Ahjoor is a decentralized savings circle application built on Starknet blockchain. The platform enables users to create and participate in savings circles (called "tontines" or "susu" in various cultures), where members contribute USDC or USDT stablecoins regularly to a shared pool and take turns receiving payouts. The application provides Starknet wallet integration, stablecoin support for stable value contributions, community-driven financial planning, and transparent circle management powered by Cairo smart contracts.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: Next.js 15 with React 18 and TypeScript in strict mode
- **Routing**: Next.js App Router with file-based routing system
- **State Management**: TanStack Query (React Query) for server state management
- **UI Framework**: Radix UI primitives with shadcn/ui components
- **Styling**: Tailwind CSS with custom design system featuring dark mode support
- **Build Tool**: Next.js with automatic optimization and hot module replacement

## Backend Architecture
- **Runtime**: Next.js API Routes with Node.js runtime
- **Language**: TypeScript with ES modules
- **API Design**: RESTful API structure with Next.js App Router API routes
- **Development Server**: Next.js development server with hot module replacement
- **Error Handling**: Next.js built-in error handling with custom error boundaries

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
- **Starknet Wallet Integration**: Starknet address-based user identification using ArgentX/Braavos
- **Session Management**: Express sessions with PostgreSQL session store
- **Cairo Smart Contracts**: Uses Starknet wallet signatures for user verification
- **Stablecoin Support**: USDC and USDT tokens for stable value contributions and payouts
- **Token Contracts**: Integrated USDC/USDT token contracts with allowance and transfer functionality

## External Dependencies
- **Blockchain**: Starknet L2 network with Cairo smart contracts
- **Starknet SDK**: starknet.js library for blockchain interactions
- **Wallet Connection**: get-starknet-core for wallet integration
- **Database**: Neon PostgreSQL serverless database
- **UI Components**: Extensive Radix UI component library
- **Development Tools**: Replit-specific tooling for cloud development
- **Styling**: Comprehensive Tailwind CSS with custom design tokens
- **Form Handling**: React Hook Form with Zod validation schemas
- **Date Management**: date-fns for date formatting and calculations

The application follows a monorepo structure with clear separation between client, server, and shared code, enabling type safety across the full stack while maintaining modularity and scalability.