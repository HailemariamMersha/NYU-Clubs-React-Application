# NYU Clubs React Application Project

## Overview

This project is a full-stack web application for managing NYU clubs. It features a React frontend built with Vite and a Node.js backend server. The application includes comprehensive testing with Vitest and React Testing Library.

## Project Structure

```
client/                    - React frontend application
├── src/                   - React components and utilities
├── index.html            - Main HTML file
├── vite.config.js        - Vite configuration
└── package.json          - Frontend dependencies

server/                    - Node.js backend server
├── routes/               - API routes
└── package.json          - Backend dependencies
```

## Features

- **React Frontend**: Modern UI with React 19
- **Vite Build Tool**: Fast development and production builds
- **Component Testing**: React Testing Library for component tests
- **API Mocking**: MSW (Mock Service Worker) for testing API calls
- **Full-Stack Application**: Complete client-server architecture

## Installation

### Frontend Setup
```bash
cd client
npm install
```

### Backend Setup
```bash
cd server
npm install
```

## Running the Project

### Development Mode

#### Start Frontend Development Server
```bash
cd client
npm run dev
```

This will start Vite's development server on `http://localhost:5173`

#### Start Backend Server
```bash
cd server
npm run start
```

### Production Build

#### Build Frontend
```bash
cd client
npm run build
```

#### Preview Production Build
```bash
cd client
npm run preview
```

## Testing

### Run Frontend Tests
```bash
cd client
npm run test
```

### Lint Code
```bash
cd client
npm run lint
```

## Frontend Dependencies

- **react** (^19.2.0): React library
- **react-dom** (^19.2.0): React DOM utilities

## Frontend Dev Dependencies

- **vite** (^6.0.0+): Build tool
- **@vitejs/plugin-react**: React plugin for Vite
- **vitest**: Unit testing framework
- **@testing-library/react**: React component testing
- **@testing-library/jest-dom**: DOM matchers for tests
- **@testing-library/user-event**: User interaction simulation
- **msw** (^2.12.3): Mock Service Worker for API mocking
- **eslint**: Code linting
- **jsdom** (^27.0.1): DOM environment for tests

## Project Features

### Clubs Management
- Browse available clubs
- View club details
- Join/leave clubs
- Create new clubs (with authentication)

### User Features
- User authentication (backend)
- Club preferences
- Activity history

## License

ISC
