# Next.js Admin Dashboard Assignment

This is a modern, responsive admin dashboard built with Next.js, Material UI (MUI), and Zustand.

## Tech Stack
- **Framework**: Next.js (App Router)
- **State Management**: Zustand
- **UI Library**: Material-UI (MUI)
- **API**: DummyJSON (Users & Products)

## Features
- **Authentication**: JWT-based login using DummyJSON Auth API.
- **Users Management**: List, search, and pagination for user data.
- **Product Catalog**: Responsive grid view with category filtering and pagination.
- **Dynamic Routing**: Dedicated detail pages for users and products.
- **Optimization**: API-side pagination and state caching via Zustand.

## Why Zustand?
I chose Zustand for state management because:
1. It has a **small footprint** and is much lighter than Redux.
2. It supports **async actions** out of the box, making API calls very clean.
3. It is easy to implement and reduces boilerplate code significantly.

## How to Run
1. Clone the repository.
2. Run `npm install`.
3. Run `npm run dev`.
4. Open `http://localhost:3000/login`.