# Bookified

A web app for having voice conversations with your books. Upload a PDF, choose a voice and ask questions about it.

## Features
- Upload books as PDF
- Voice conversations with an AI assistant using Vapi
- Answers based on text searched from the book
- Choice of voices and live transcript
- Search books by title or author
- Login and Free, Standard and Pro plans

## Tech Stack
Next.js, React, TypeScript, Tailwind CSS, shadcn/ui, MongoDB (Mongoose), Clerk, Vapi, ElevenLabs voices, Vercel Blob, PDF.js

## Run Locally
1. `git clone https://github.com/PrachiSen11/bookified.git`
2. `cd bookified && npm install`
3. Create a `.env.local` file:
   ```
   MONGODB_URI=
   NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=
   CLERK_SECRET_KEY=
   bookified_READ_WRITE_TOKEN=
   NEXT_PUBLIC_VAPI_API_KEY=
   NEXT_PUBLIC_ASSISTANT_ID=
   ```
4. `npm run dev` and open http://localhost:3000

