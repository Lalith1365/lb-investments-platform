# LB Investments Platform

A modern React-based startup investment platform designed to connect investors with high-potential startups and provide tools for discovering opportunities, tracking investments, and managing portfolios.

## Overview

**LB Investments** is a frontend investment-platform prototype built with React, TypeScript, Tailwind CSS, and Vite.

The application provides an end-to-end user experience covering startup discovery, startup details, investor authentication, portfolio tracking, investment dashboards, pricing plans, and responsive navigation.

> **Note:** This project is currently a frontend/demo implementation. Startup, investment, authentication, and portfolio data are mocked locally for demonstration purposes. A production version would connect these workflows to a secure backend, database, and authentication service.

## Features

### 🏠 Landing Page

* Hero section introducing the investment platform
* Featured startup listings
* How-it-works section
* Investment minimum information
* Investor testimonials
* Responsive navigation and footer

### 🚀 Startup Discovery

* Browse startup opportunities
* Filter startups by sector and other criteria
* Sort startup listings
* View detailed startup profiles
* Display funding progress, investor count, location, founding year, and team information
* Minimum investment display of ₹5 Lakhs

### 📊 Investor Dashboard

* Total invested amount
* Portfolio growth
* Active investments
* Investor network statistics
* Investment portfolio overview
* Recent activity
* Upcoming events
* Recommended investment opportunities

### 💼 Portfolio Management

* View investment holdings
* Track investment amounts and current values
* Display portfolio performance
* Organize investments by startup and sector

### 🔐 Authentication

* Investor and startup signup flows
* Login and logout functionality
* Protected dashboard and portfolio routes
* Client-side authentication state management
* User session persistence using browser `localStorage`

### 💳 Pricing

* Free plan
* Premium plan
* Enterprise plan
* Feature comparison between plans

### 🌙 Theme Support

* Light and dark mode
* System theme preference detection
* Theme preference persistence using `localStorage`

## Tech Stack

| Technology   | Purpose                              |
| ------------ | ------------------------------------ |
| React        | Frontend UI development              |
| TypeScript   | Type-safe application development    |
| Vite         | Development server and build tooling |
| Tailwind CSS | Responsive styling and UI design     |
| React Router | Client-side routing                  |
| Lucide React | UI icons                             |
| ESLint       | Code quality and linting             |
| PostCSS      | CSS processing                       |

## Application Structure

```text
src/
├── components/
│   ├── auth/
│   ├── dashboard/
│   ├── home/
│   ├── layout/
│   ├── startups/
│   └── ui/
│
├── context/
│   ├── AuthContext.tsx
│   └── ThemeContext.tsx
│
├── data/
│   └── mockData.ts
│
├── pages/
│   ├── Dashboard.tsx
│   ├── Home.tsx
│   ├── LBPortfolio.tsx
│   ├── Login.tsx
│   ├── Portfolio.tsx
│   ├── Pricing.tsx
│   ├── Signup.tsx
│   ├── StartupDetail.tsx
│   └── Startups.tsx
│
├── types/
│   └── index.ts
│
├── App.tsx
├── index.css
└── main.tsx
```

## Application Routes

| Route           | Description             |
| --------------- | ----------------------- |
| `/`             | Landing page            |
| `/login`        | Investor login          |
| `/signup`       | Account registration    |
| `/dashboard`    | Investor dashboard      |
| `/startups`     | Browse startups         |
| `/startups/:id` | Startup details         |
| `/portfolio`    | Investment portfolio    |
| `/pricing`      | Pricing plans           |
| `/lb-portfolio` | LB investment portfolio |

## Getting Started

### Prerequisites

Make sure you have installed:

* Node.js
* npm
* Git

### Installation

Clone the repository:

```bash
git clone https://github.com/Lalith1365/lb-investments-platform.git
```

Navigate to the project directory:

```bash
cd lb-investments-platform
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open the local URL displayed in the terminal, typically:

```text
http://localhost:5173
```

## Available Scripts

### Development

```bash
npm run dev
```

Starts the Vite development server.

### Production Build

```bash
npm run build
```

Creates an optimized production build.

### Linting

```bash
npm run lint
```

Runs ESLint checks across the project.

### Preview Production Build

```bash
npm run preview
```

Runs the generated production build locally.

## Demo Architecture

The current implementation uses local mock data to simulate the platform's core workflows.

```text
User
  │
  ▼
React Application
  │
  ├── Authentication Context
  │      └── localStorage
  │
  ├── Startup Discovery
  │      └── Mock Startup Data
  │
  ├── Investor Dashboard
  │      └── Mock Portfolio Data
  │
  ├── Portfolio Management
  │      └── Mock Investment Data
  │
  └── Theme Context
         └── localStorage
```

## Future Improvements

The following improvements would be required for a production-ready platform:

* Build a secure backend API
* Add PostgreSQL or another production database
* Implement secure authentication and authorization
* Add real investor and startup accounts
* Connect startup and investment data to a backend
* Implement real investment transaction workflows
* Add payment gateway integration
* Add real-time portfolio valuation
* Add advanced investment analytics and charts
* Implement role-based access control
* Add API validation and error handling
* Add automated testing
* Add CI/CD with GitHub Actions
* Deploy the application to a production hosting platform

## Project Goals

The project demonstrates practical frontend development concepts including:

* Component-based architecture
* TypeScript interfaces and type safety
* Client-side routing
* Context-based state management
* Protected routes
* Responsive UI design
* Reusable UI components
* Local persistence
* Filtering and sorting
* Dashboard-oriented data presentation
* Scalable project organization

## Disclaimer

This application is a **software development project and UI prototype**. The investment figures, startup information, returns, and portfolio data displayed within the application are demonstration data and should not be considered financial advice or actual investment opportunities.

## Author

**Bachina Lalith**

GitHub: [Lalith1365](https://github.com/Lalith1365)

---

⭐ If you find this project useful or interesting, feel free to explore the code and provide feedback.
