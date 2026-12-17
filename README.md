# Eventify v2

Eventify is a small event management web app. You can list, create, edit and delete events such as concerts, meetups, workshops and conferences. Data comes from a REST API.

## Features

- Event list with date, time, venue, category, capacity and price
- Create and edit events in a dialog, with form validation
- Delete events with a confirmation step
- Loading, empty and error states for the event list
- Past events are marked as "Ended" and can no longer be edited

## Tech stack

- [Next.js 16](https://nextjs.org) (App Router) and React 19
- TypeScript
- Tailwind CSS 4 with shadcn/ui components built on Base UI
- TanStack Query and Axios for data fetching
- React Hook Form and Zod for forms and validation

## Getting started

You need Node.js 20.9 or later and a REST API that serves the `/events` resource.

1. Install the dependencies:

   ```bash
   npm install
   ```

2. Create a `.env.local` file in the project root:

   ```bash
   NEXT_PUBLIC_API_URL=https://your-api.example.com
   ```

3. Start the development server:

   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000). The event list is at `/events`.

## API

The app calls these endpoints, relative to `NEXT_PUBLIC_API_URL`:

| Method | Path          | Purpose         |
| ------ | ------------- | --------------- |
| GET    | `/events`     | List events     |
| POST   | `/events`     | Create an event |
| PUT    | `/events/:id` | Update an event |
| DELETE | `/events/:id` | Delete an event |

An event has the following shape:

| Field         | Type             | Rules                                             |
| ------------- | ---------------- | ------------------------------------------------- |
| `id`          | string           | Set by the API                                    |
| `title`       | string           | At least 3 characters                             |
| `description` | string           | At least 3 characters                             |
| `venue`       | string           | At least 3 characters                             |
| `category`    | string           | `concert`, `meetup`, `workshop` or `conference`   |
| `date`        | string           | Required; the app sends ISO 8601                  |
| `capacity`    | number           | Positive integer                                  |
| `price`       | number           | Zero or more; zero is shown as "Free"             |
| `createdAt`   | string or number | Optional, set by the API                          |

## Project structure

```
src/
  app/                 Routes and layout
  components/          Shared layout and UI components
  features/events/     Event components, hooks, API calls and schema
  lib/                 API client and utilities
```

## Scripts

| Command         | Description                |
| --------------- | -------------------------- |
| `npm run dev`   | Start the development server |
| `npm run build` | Build for production       |
| `npm run start` | Run the production build   |
| `npm run lint`  | Run ESLint                 |
