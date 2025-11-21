import { clerkMiddleware, createRouteMatcher } from '@clerk/nextjs/server';
import { NextResponse } from 'next/server';

const isAuthRoute = createRouteMatcher(['/sign-in(.*)', '/sign-up(.*)']);
const isProtectedRoute = createRouteMatcher(['/dashboard(.*)', '/profile(.*)']);

export default clerkMiddleware(async (auth, req) => {
  const { userId } = await auth();

  // Si intenta entrar a rutas protegidas sin loguearse → redirect a sign-in
  if (!userId && isProtectedRoute(req)) {
    const signInUrl = new URL('/sign-in', req.url);
    signInUrl.searchParams.set('redirect_url', req.url);
    return NextResponse.redirect(signInUrl);
  }

  if (userId && isAuthRoute(req)) {
    return NextResponse.redirect(new URL('/dashboard', req.url));
  }

  return NextResponse.next();
});

export const config = {
  matcher: [
    // '/((?!_next|static|favicon.ico|api/webhook|api/onboarding).*)',
    '/((?!.+\\.[\\w]+$|_next).*)', // protege rutas de aplicación
    '/api/(.*)',                   // protege TODAS las rutas API
  ],
};
