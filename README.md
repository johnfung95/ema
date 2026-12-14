# EMA

EMA is a digital wishing board inspired by **ema (絵馬)**, the wooden plaques on which visitors at Japanese Shinto shrines write prayers, wishes, and messages. The application presents each wish on an ema-style plaque and provides a shared space for visitors to browse and create wishes.

## Features

- Browse wishes in a responsive, paginated gallery.
- Create a wish with an optional author name; unnamed wishes are attributed to the signed-in user or to `Anonymous`.
- Open an individual ema page to read its full content and details.
- Learn about the cultural background of ema on the About page.
- Read and add comments on individual ema pages, with the newest comments shown first.

## Tech Stack

- **Framework:** Next.js 16 with the App Router
- **UI:** React 19, TypeScript, Tailwind CSS 4, and React Icons
- **Database:** MongoDB using the official Node.js driver
- **Authentication:** NextAuth configuration with Google OAuth environment variables
- **Utilities:** Moment for date formatting

## Getting Started

### Prerequisites

- Node.js 22
- npm
- A MongoDB database

### Installation

```bash
npm install
```

### Required Environment Variables

Create a `.env` file in the project root and provide the following values:

| Variable | Description |
| --- | --- |
| `MONGODB_URI` | MongoDB connection string used to connect to the application's databases. |
| `GOOGLE_ID` | Google OAuth client ID used for Google sign-in. |
| `GOOGLE_CLIENT_SECRET` | Google OAuth client secret used for Google sign-in. |
| `NEXTAUTH_SECRET` | Secret used by NextAuth to secure authentication tokens and sessions. |

```dotenv
MONGODB_URI=your_mongodb_connection_string
GOOGLE_ID=your_google_oauth_client_id
GOOGLE_CLIENT_SECRET=your_google_oauth_client_secret
NEXTAUTH_SECRET=your_nextauth_secret
```

Do not commit `.env` or its credentials to version control.

### Development

```bash
npm run dev
```

The development server runs at [http://localhost:3521](http://localhost:3521).

### Production

```bash
npm run build
npm start
```

Run the linter with:

```bash
npm run lint
```

## Application Routes

| Route | Purpose |
| --- | --- |
| `/` | Landing page |
| `/emas` | Paginated wish gallery |
| `/create-ema` | Create a new wish |
| `/ema-content/[id]` | Individual ema and its comments |
| `/about` | Background information about ema |

## Project Structure

```text
app/                 Next.js pages and API route handlers
components/          Ema, comment, form, and shared UI components
contexts/            Client-side UI and loading state
interface/           TypeScript data models
public/              Images and other static assets
styles/              Global styles
utils/database.ts    MongoDB connection and data-access functions
```

Server components retrieve wishes and comments through `utils/database.ts`. Client components handle forms, comment visibility, and pagination, while API route handlers create wishes and comments.

## Database Overview

The application uses a MongoDB database named `ema`:

- `wish` stores wish content, author, creation date, likes, tags, and a reference to the corresponding comments document.
- `comments` stores the comment array associated with a wish.

A separate `accounts` database contains user records used by the authentication-related data-access functions.
