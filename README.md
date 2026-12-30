# GharKhoj Web App

A responsive Next.js frontend for the GharKhoj rental property platform. Built for the sprint requirement with a homepage, registration, login and forgot-password pages.

## Tech stack
- Next.js App Router + TypeScript
- Tailwind CSS v4 (with custom responsive CSS)
- React Hook Form for form state management
- class-transformer + class-validator for validation
- Lucide React icons

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Routes
- `/` — GharKhoj homepage and sample property cards
- `/register` — create an account as a seeker or owner
- `/login` — login form
- `/forget-password` — password recovery request form

## Validation
The forms use React Hook Form with a custom resolver that transforms values into DTO classes using `plainToInstance()` and validates them using `validateSync()` from class-validator. Successful client-side validation displays a success message and the requested `alert('Ready to send to backend')`.

## Before production
This is a frontend sprint implementation. Authentication, database storage, actual property listings, messaging and password-reset email delivery need a backend/API integration. The sample property cards and images are demonstration content.
