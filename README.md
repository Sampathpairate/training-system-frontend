# Training Data Management System - Frontend

React + TypeScript + Vite frontend for the Training Data Management System with Tailwind CSS styling.

## Features

- User authentication (Login/Register)
- Protected routes with JWT token management
- Responsive dashboard interface
- Tailwind CSS styling
- TypeScript for type safety
- Axios API client with interceptors
- React Context for state management

## Prerequisites

- Node.js 16+ and npm/yarn
- Backend API running on http://localhost:8000

## Installation

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment

Copy `.env.example` to `.env`:

```bash
cp .env.example .env
```

Update the `.env` file with your backend URL:

```
VITE_API_URL=http://localhost:8000
VITE_API_TIMEOUT=30000
```

## Running the Application

### Development

```bash
npm run dev
```

The frontend will be available at `http://localhost:5173`

### Build

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## Project Structure

```
src/
├── components/          # Reusable React components
│   ├── Dashboard/      # Dashboard components
│   ├── Auth/           # Auth-related components
│   ├── Upload/         # File upload components
│   └── Layout/         # Layout components
├── pages/              # Page components (routed)
│   ├── LoginPage.tsx
│   ├── RegisterPage.tsx
│   ├── DashboardPage.tsx
│   └── ...
├── context/            # React Context providers
│   └── AuthContext.tsx
├── hooks/              # Custom React hooks
├── services/           # API services
│   └── api.ts
├── types/              # TypeScript types
│   └── index.ts
├── App.tsx             # Main app component
├── main.tsx            # React entry point
└── index.css           # Global styles
```

## Authentication

The app uses JWT (JSON Web Tokens) for authentication:

1. **Registration**: Create a new account via `/register`
2. **Login**: Authenticate via `/login` to get access and refresh tokens
3. **Token Storage**:
   - Access token stored in localStorage
   - Refresh token stored in localStorage
4. **Token Refresh**: Automatically handles token refresh on 401 responses
5. **Logout**: Clears tokens and redirects to login

## API Integration

### Axios Configuration

The API client is configured with:
- Base URL from `VITE_API_URL` environment variable
- Automatic JWT token attachment to all requests
- Automatic token refresh on expiry
- Timeout configuration

### Making API Calls

```typescript
import api from '@/services/api';

// GET request
const data = await api.get('/api/endpoint');

// POST request
const response = await api.post('/api/endpoint', { data });

// PUT request
const response = await api.put('/api/endpoint/:id', { updatedData });

// DELETE request
await api.delete('/api/endpoint/:id');
```

## Available Routes

- `/login` - Login page
- `/register` - Registration page
- `/dashboard` - Main dashboard (protected)

## Authentication Context

Use the `useAuth` hook to access authentication state and functions:

```typescript
import { useAuth } from '@/context/AuthContext';

const MyComponent = () => {
  const { user, isAuthenticated, login, register, logout } = useAuth();

  return (
    <>
      {isAuthenticated && <p>Welcome {user?.username}</p>}
    </>
  );
};
```

## Styling

The project uses:
- **Tailwind CSS** for utility-first CSS
- **Custom CSS** in `index.css` for global styles
- Responsive design with mobile-first approach

## Development Guide

### Adding a New Page

1. Create component in `src/pages/MyPage.tsx`
2. Add route in `src/App.tsx` Routes
3. Protect with `<ProtectedRoute>` if needed

### Adding API Endpoints

1. Create service in `src/services/`
2. Use `api` client from `src/services/api.ts`
3. Return typed responses using type definitions

### Adding Types

Define all types in `src/types/index.ts` for consistency

## Troubleshooting

**Can't connect to backend:**
- Verify backend is running on http://localhost:8000
- Check `VITE_API_URL` in `.env`
- Check CORS configuration in backend

**Login not working:**
- Check network tab in browser DevTools
- Verify email and password are correct
- Check backend logs for errors

**Token expiry issues:**
- Refresh token handling is automatic
- If still failing, clear localStorage and login again
- Check token expiry times in backend config

**Build issues:**
- Clear `node_modules` and reinstall: `rm -rf node_modules && npm install`
- Clear TypeScript cache: `npm run build -- --force`

## Deployment

### Build for Production

```bash
npm run build
```

Output will be in `dist/` directory

### Deploy to Vercel

```bash
npm install -g vercel
vercel
```

### Deploy to Netlify

```bash
npm install -g netlify-cli
netlify deploy --prod --dir=dist
```

## Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## License

MIT
