# AI Career Coach

**AI Career Coach** is a modern, comprehensive full-stack web application designed to help users navigate their career paths with the power of Artificial Intelligence. Built using Next.js and the Gemini API, it provides intelligent features such as an AI-powered resume builder, automatic cover letter generation, interview preparation quizzes, and personalized career insights.

## Features

- **AI Resume Builder:** Generate professional, tailored resumes based on your experience and target role using Google's Gemini AI.
- **Cover Letter Generator:** Automatically craft compelling, personalized cover letters to match specific job descriptions.
- **Interview Preparation Quizzes:** Test your knowledge and prepare for interviews with AI-generated quizzes customized to your industry and role.
- **Career Insights & Analytics:** Visualize your career progression and industry trends using interactive charts.
- **Secure Authentication:** Robust user authentication and profile management powered by Clerk.
- **Background Jobs:** Reliable background processing and task scheduling using Inngest.

## Tech Stack

- **Frontend/Framework:** [Next.js](https://nextjs.org/) (App Router), React
- **Styling:** [Tailwind CSS](https://tailwindcss.com/) & [Shadcn UI](https://ui.shadcn.com/)
- **Authentication:** [Clerk](https://clerk.com/)
- **Database:** PostgreSQL (via [Neon](https://neon.tech/)) with [Prisma ORM](https://www.prisma.io/)
- **AI Integration:** [Google Generative AI (Gemini)](https://ai.google.dev/)
- **Background Jobs:** [Inngest](https://www.inngest.com/)
- **Form Handling:** React Hook Form & Zod
- **Charts:** Recharts

## Getting Started

### Prerequisites

- Node.js (v18 or higher recommended)
- npm, yarn, pnpm, or bun
- A PostgreSQL database (e.g., Neon)
- API Keys for Clerk, Gemini, and Inngest

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/yourusername/career-coach.git
   cd career-coach
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up environment variables:
   Create a `.env` or `.env.local` file in the root directory with the following keys:

   ```env
   # Clerk Authentication
   NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=your_clerk_publishable_key
   CLERK_SECRET_KEY=your_clerk_secret_key
   NEXT_PUBLIC_CLERK_SIGN_IN_URL=/sign-in
   NEXT_PUBLIC_CLERK_SIGN_UP_URL=/sign-up
   
   # Database Configuration (Prisma/Neon)
   DATABASE_URL=your_postgresql_database_url

   # Google Gemini AI
   GEMINI_API_KEY=your_gemini_api_key

   # Inngest Background Jobs
   INNGEST_EVENT_KEY=your_inngest_event_key
   INNGEST_SIGNING_KEY=your_inngest_signing_key
   ```

4. Set up the database schema:
   ```bash
   npx prisma generate
   npx prisma db push
   ```

### Running the Application

1. Start the development server:
   ```bash
   npm run dev
   ```

2. Start the Inngest local development server (in a separate terminal):
   ```bash
   npm run inngest:dev
   ```

3. Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Scripts

- `npm run dev`: Starts the Next.js development server.
- `npm run build`: Builds the application for production.
- `npm run start`: Starts the production server.
- `npm run lint`: Runs ESLint to check for code quality issues.
- `npm run inngest:dev`: Starts the Inngest UI dev server for local background jobs execution.
