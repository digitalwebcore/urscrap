// middleware.ts
import { NextResponse } from 'next/server';
import { getToken } from 'next-auth/jwt';

// Define role-based protected routes (only these routes require authentication)
const roleProtectedRoutes = {
    seller: '/seller',
    admin: '/admin',
    buyer: '/user', // Note: using /user for buyer routes as specified
};

// Define role-specific sign-in pages
const roleSignInPages = {
    seller: '/auth/seller/signin',
    admin: '/auth/admin/signin',
    buyer: '/auth/buyer/signin',
};

// Helper function to check if the current path requires authentication
function isProtectedPath(path) {
    return Object.values(roleProtectedRoutes).some(routePrefix => 
        path.startsWith(routePrefix)
    );
}

// Helper function to check if path requires specific role
function getRequiredRole(path){
    for (const [role, routePrefix] of Object.entries(roleProtectedRoutes)) {
        if (path.startsWith(routePrefix)) {
            return role;
        }
    }
    return null;
}

export async function middleware(request) {
    const path = request.nextUrl.pathname;

    // Only check authentication for protected paths
    if (!isProtectedPath(path)) {
        return NextResponse.next();
    }

    try {
        // Get the token using NextAuth's getToken function
        const token = await getToken({
            req: request,
            secret: process.env.NEXTAUTH_SECRET,
        });

        // Check if the current path requires a specific role
        const requiredRole = getRequiredRole(path);
        
        // If no token found, redirect to role-specific sign-in page
        if (!token) {
            const signInUrl = requiredRole ? roleSignInPages[requiredRole] : '/auth/signin';
            const loginUrl = new URL(signInUrl, request.url);
            // Add the original URL as a query parameter for redirect after login
            loginUrl.searchParams.set('callbackUrl', request.url);
            return NextResponse.redirect(loginUrl);
        }
        
        if (requiredRole) {
            // Check if user has the required role
            const userRole = token.role;
            
            if (!userRole || userRole !== requiredRole) {
                // User doesn't have the required role
                // Redirect to appropriate dashboard based on their actual role
                let redirectUrl;
                
                switch (userRole) {
                    case 'seller':
                        redirectUrl = '/seller/post';
                        break;
                    case 'admin':
                        redirectUrl = '/admin/deal-with-us';
                        break;
                    case 'buyer':
                        redirectUrl = '/user/dashboard';
                        break;
                    default:
                        // If user has no role or unknown role, redirect to role-specific sign-in
                        const signInUrl = roleSignInPages[requiredRole];
                        const loginUrl = new URL(signInUrl, request.url);
                        loginUrl.searchParams.set('callbackUrl', request.url);
                        return NextResponse.redirect(loginUrl);
                }
                
                // If user is trying to access a role they don't have, redirect to their appropriate dashboard
                const unauthorizedUrl = new URL(redirectUrl, request.url);
                return NextResponse.redirect(unauthorizedUrl);
            }
        }

        // User is authenticated and has required role (if any), proceed with the request
        return NextResponse.next();

    } catch (error) {
        console.error('Middleware error:', error);
        
        // If there's an error getting the token, redirect to appropriate sign-in page
        const requiredRole = getRequiredRole(path);
        const signInUrl = requiredRole ? roleSignInPages[requiredRole] : '/auth/signin';
        const loginUrl = new URL(signInUrl, request.url);
        loginUrl.searchParams.set('callbackUrl', request.url);
        return NextResponse.redirect(loginUrl);
    }
}

// Configure which paths the middleware runs on
export const config = {
    matcher: [
        /*
         * Match all request paths except:
         * - API routes that handle their own auth (except /api/auth)
         * - _next/static (static files)
         * - _next/image (image optimization files)
         * - _next/webpack (webpack files)
         * - favicon.ico (favicon file)
         * - manifest.json (PWA manifest)
         * - sw.js (service worker)
         * - workbox- (workbox files)
         * - icons (all icons)
         */
        '/((?!api(?!/auth)|_next/static|_next/image|_next/webpack|favicon.ico|manifest.json|sw.js|icons|workbox-).*)',
    ],
};