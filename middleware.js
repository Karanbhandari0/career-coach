import { clerkMiddleware, createRouteMatcher } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";

// ✅ Public routes (NO authentication required)
const isPublicRoute = createRouteMatcher([
  "/", 
  "/sign-in(.*)",
  "/sign-up(.*)",
  "/api/inngest(.*)",   // 🔥 VERY IMPORTANT (fixes your error)
]);

// 🔒 Protected routes (require login)
const isProtectedRoute = createRouteMatcher([
  "/dashboard(.*)",
  "/resume(.*)",
  "/interview(.*)",
  "/ai-cover-letter(.*)",
  "/onboarding(.*)",
]);

export default clerkMiddleware(async (auth, req) => {
  const { userId, redirectToSignIn } = await auth();

  // ✅ Allow public routes
  if (isPublicRoute(req)) {
    return NextResponse.next();
  }

  // 🔒 Protect private routes
  if (!userId && isProtectedRoute(req)) {
    return redirectToSignIn();
  }

  // ✅ Allow everything else
  return NextResponse.next();
});

// ✅ Middleware matcher
export const config = {
  matcher: [
    // Run middleware on all routes except static files
    '/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|png|gif|svg|ico|woff2?|ttf)).*)',
    
    // Include API routes
    '/(api|trpc)(.*)',
  ],
};