import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { getToken } from 'next-auth/jwt';

const commonPrivateRoutes = ['/dashboard'];

const roleBasedPrivateRoutes = {
  admin: '/dashboard/admin',
  projectManager: '/dashboard/project_manager',
  engineer: '/dashboard/engineer',
};

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const token = await getToken({
    req: request,
    secret:
      process.env.NEXTAUTH_SECRET ||
      'nexaforge_nextauth_dev_secret_change_in_production_2026',
  });

  if (!token) {
    return NextResponse.redirect(new URL('/login', request.url));
  }

  const user = (token.user || token) as { role?: string };
  const userRole = user.role || (token.role as string | undefined);

  if (commonPrivateRoutes.includes(pathname)) {
    if (!userRole) {
      return NextResponse.redirect(new URL('/login', request.url));
    }

    let roleRoute = userRole.toLowerCase();
    if (roleRoute === 'super_admin') roleRoute = 'admin';
    return NextResponse.redirect(new URL(`/dashboard/${roleRoute}`, request.url));
  }

  if (
    pathname.startsWith(roleBasedPrivateRoutes.admin) &&
    userRole !== 'SUPER_ADMIN' &&
    userRole !== 'ADMIN'
  ) {
    return NextResponse.redirect(new URL('/dashboard', request.url));
  }

  if (
    pathname.startsWith(roleBasedPrivateRoutes.projectManager) &&
    userRole !== 'PROJECT_MANAGER'
  ) {
    return NextResponse.redirect(new URL('/dashboard', request.url));
  }

  if (
    pathname.startsWith(roleBasedPrivateRoutes.engineer) &&
    userRole !== 'ENGINEER'
  ) {
    return NextResponse.redirect(new URL('/dashboard', request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: '/dashboard/:path*',
};
