import { getToken } from 'next-auth/jwt';
import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

const publicRoutes = ['/login', '/forgot-password', '/reset-password'];

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const isPublicRoute = publicRoutes.some((route) => pathname.startsWith(route));

  const token = await getToken({ req: request, secret: process.env.NEXTAUTH_SECRET });

  if (!token && !isPublicRoute) {
    return NextResponse.redirect(new URL('/login', request.url));
  }

  if (token && isPublicRoute) {
    const role = token.role as string;
    const redirectMap: Record<string, string> = {
      SUPER_ADMIN: '/dashboard/admin',
      ADMIN: '/dashboard/admin',
      PROJECT_MANAGER: '/dashboard/project_manager',
      ENGINEER: '/dashboard/engineer',
      CLIENT: '/dashboard/client',
    };
    return NextResponse.redirect(new URL(redirectMap[role] || '/dashboard/admin', request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)'],
};
