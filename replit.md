# ML Product Analysis Dashboard

## Overview

A machine learning product analysis dashboard that visualizes supermarket product sales data using K-means clustering and regression models. The application provides interactive data visualization for analyzing product performance, identifying customer segments through clustering, and predicting profit using regression techniques.

The dashboard features three main sections:
- **Data Overview**: Dataset statistics, preprocessing summary, and category distribution
- **Clustering**: K-means analysis with elbow method visualization, cluster scatter plots, and business insights
- **Regression**: Linear and polynomial regression model comparison with actual vs predicted charts and residual analysis

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React with TypeScript
- **Routing**: Wouter (lightweight React router)
- **State Management**: TanStack React Query for server state
- **UI Components**: shadcn/ui component library built on Radix UI primitives
- **Styling**: Tailwind CSS with CSS variables for theming (light/dark mode support)
- **Charts**: Recharts library for data visualization
- **Build Tool**: Vite with React plugin

The frontend follows a component-based architecture with:
- Reusable chart components (ElbowChart, ClusterScatterPlot, ActualVsPredictedChart, etc.)
- Dashboard page as the main entry point
- Custom hooks for mobile detection and toast notifications

### Backend Architecture
- **Runtime**: Node.js with Express
- **Language**: TypeScript with ESM modules
- **API Structure**: RESTful endpoints under `/api` prefix
- **ML Processing**: Custom implementations of K-means clustering and regression algorithms (no external ML libraries)

The server implements machine learning algorithms from scratch:
- `server/ml/preprocessing.ts`: Data cleaning, missing value imputation, normalization
- `server/ml/kmeans.ts`: K-means++ initialization, clustering, elbow method
- `server/ml/regression.ts`: Linear and polynomial regression with train-test split

### Data Flow
1. CSV data loaded from `attached_assets/product_sales.csv`
2. Server preprocesses data and caches results
3. Frontend fetches analysis via `/api/analysis` endpoint
4. React Query caches responses for efficient re-rendering

### Build System
- Development: Vite dev server with HMR
- Production: Vite builds frontend to `dist/public`, esbuild bundles server to `dist/index.cjs`
- TypeScript compilation with path aliases (`@/` for client, `@shared/` for shared code)

## External Dependencies

### Database
- **PostgreSQL**: Configured via Drizzle ORM with connection string from `DATABASE_URL` environment variable
- **Schema**: Defined in `shared/schema.ts` using Drizzle's PostgreSQL adapter
- **Migrations**: Managed via `drizzle-kit push` command
- **Session Storage**: `connect-pg-simple` for PostgreSQL session storage (optional)

Note: The current implementation uses in-memory storage (`MemStorage` class) and can operate without a database connection for the ML analysis features.

### Key NPM Packages
- **UI**: `@radix-ui/*` primitives, `class-variance-authority`, `clsx`, `tailwind-merge`
- **Charts**: `recharts`, `embla-carousel-react`
- **Forms**: `react-hook-form`, `@hookform/resolvers`, `zod`
- **Data**: `drizzle-orm`, `drizzle-zod` for database operations
- **Date Handling**: `date-fns`

### External Services
- No external APIs required for core functionality
- ML analysis runs entirely server-side using custom implementations