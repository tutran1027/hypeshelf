# HypeShelf

A Next.js application for sharing and discovering book and media recommendations, built with Clerk authentication and Convex backend.

## Tech Stack

- **Next.js 14** (App Router)
- **TypeScript**
- **Clerk** - Authentication
- **Convex** - Backend database and real-time queries
- **Tailwind CSS** - Styling

## Project Structure

```
├── app/                    # Next.js App Router pages
│   ├── layout.tsx         # Root layout with Clerk and Convex providers
│   ├── page.tsx           # Home page with recommendations list
│   ├── sign-in/           # Clerk sign-in page
│   └── sign-up/           # Clerk sign-up page
├── components/            # React components
│   ├── ConvexClientProvider.tsx
│   ├── RecommendationsList.tsx  # Read-only recommendations display
│   ├── RecommendationForm.tsx   # TODO: Implement submission form
│   └── GenreFilter.tsx          # TODO: Implement filtering
├── convex/                # Convex backend
│   ├── schema.ts          # Database schema
│   ├── recommendations.ts # Read-only queries (implemented)
│   └── recommendations.mutations.ts # TODO: Implement mutations
├── lib/                   # Utility functions
│   └── auth.ts            # TODO: Implement role-based access control
└── types/                 # TypeScript type definitions
    └── recommendations.ts
```

## Setup Instructions

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Set up Clerk:**
   - Create a Clerk account at https://clerk.com
   - Create a new application
   - Copy your API keys to `.env.local`:
     ```
     NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_...
     CLERK_SECRET_KEY=sk_test_...
     ```

3. **Set up Convex:**
   - Install Convex CLI: `npm install -g convex`
   - Run `npx convex dev` to initialize Convex
   - Copy the deployment URL to `.env.local`:
     ```
     NEXT_PUBLIC_CONVEX_URL=https://your-deployment.convex.cloud
     ```
   - Configure Clerk JWT issuer in Convex dashboard (for authentication)

4. **Run the development server:**
   ```bash
   npm run dev
   ```

5. **Run Convex in development mode (in a separate terminal):**
   ```bash
   npm run convex:dev
   ```

## Features Implemented

✅ Next.js App Router structure  
✅ Clerk authentication setup (sign-in/sign-up pages)  
✅ Convex schema for recommendations  
✅ Read-only recommendations display  
✅ Basic layout and styling  

## TODO: Manual Implementation Required

The following features need to be implemented manually to meet the "human-built requirement":

### 1. Recommendation Submission Form
**Location:** `components/RecommendationForm.tsx`

- Create form with fields: title, genre (dropdown), link, blurb
- Add validation
- Implement Convex mutation `convex/recommendations.mutations.ts::create`
- Handle form submission and success/error states
- Get current user ID from Clerk's `useUser()` hook

### 2. Role-Based Access Control
**Location:** `lib/auth.ts`

Choose one approach:
- **Option A:** Store roles in Clerk's user metadata (`publicMetadata.role`)
- **Option B:** Create a Convex table for user roles
- **Option C:** Use Clerk's organization features

Implement:
- `getUserRole()` - Get current user's role
- `isAdmin()` - Check if user is admin
- Use these functions to conditionally show/hide admin features

### 3. Genre Filtering
**Location:** `components/GenreFilter.tsx`

- Add state management for selected genre
- Update `RecommendationsList` to use filtered query
- Use `api.recommendations.getByGenre` when a genre is selected
- Show "All" option to clear filter

### 4. Delete Functionality
**Location:** `convex/recommendations.mutations.ts::remove`

- Implement mutation to delete recommendations
- Add authorization check (admin OR creator)
- Add delete button to `RecommendationCard` component
- Show delete button only to authorized users

### 5. Staff Pick Toggle
**Location:** `convex/recommendations.mutations.ts::toggleStaffPick`

- Implement mutation to toggle staff pick status
- Add admin-only authorization check
- Add toggle button to `RecommendationCard` component
- Show toggle button only to admins

## Convex Functions

### Queries (Implemented)
- `recommendations.getLatest` - Get latest recommendations
- `recommendations.getByGenre` - Get recommendations by genre
- `recommendations.getStaffPicks` - Get staff picks
- `recommendations.getByUser` - Get recommendations by user

### Mutations (TODO)
- `recommendations.create` - Create new recommendation
- `recommendations.remove` - Delete recommendation
- `recommendations.toggleStaffPick` - Toggle staff pick status

## Database Schema

The `recommendations` table has the following fields:
- `_id` - Convex document ID (auto-generated)
- `title` - Recommendation title (string)
- `genre` - Genre/category (string)
- `link` - URL to the recommended item (string)
- `blurb` - Description/review (string)
- `createdBy` - Clerk user ID (string)
- `createdAt` - Unix timestamp (number)
- `staffPick` - Whether it's a staff pick (boolean)

Indexes:
- `by_createdAt` - For sorting by date
- `by_genre` - For genre filtering
- `by_staffPick` - For staff picks
- `by_createdBy` - For user's recommendations

## Notes

- All authentication is handled by Clerk middleware
- Convex provides real-time updates automatically
- The app uses Tailwind CSS for styling (minimal styles included)
- TypeScript types are defined in `types/recommendations.ts`
