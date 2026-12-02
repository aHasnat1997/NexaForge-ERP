/* eslint-disable @typescript-eslint/no-explicit-any */
import NextAuth, { NextAuthOptions, DefaultSession, DefaultUser } from 'next-auth';
import CredentialsProvider from 'next-auth/providers/credentials';
import { DefaultJWT } from 'next-auth/jwt';

declare module 'next-auth' {
  interface Session {
    accessToken?: string;
    refreshToken?: string;
    role?: string;
    user: {
      id: string;
      email: string;
      role?: string;
    } & DefaultSession['user'];
  }

  interface User extends DefaultUser {
    accessToken?: string;
    refreshToken?: string;
    role?: string;
    firstName?: string;
    lastName?: string;
  }
}

declare module 'next-auth/jwt' {
  interface JWT extends DefaultJWT {
    accessToken?: string;
    refreshToken?: string;
    role?: string;
    user?: any;
  }
}

const API_BASE_URL =
  process.env.INTERNAL_API_URL ||
  process.env.NEXT_PUBLIC_API_URL ||
  'http://localhost:5000/nexaforge/api/v1';

const authOptions: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      name: 'credentials',
      credentials: {
        email: { label: 'Email', type: 'email' },
        password: { label: 'Password', type: 'password' },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          return null;
        }

        try {
          const response = await fetch(`${API_BASE_URL}/user/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              email: credentials.email,
              password: credentials.password,
            }),
          });

          const responseData = await response.json();

          if (response.ok && responseData.success) {
            const token = responseData.data;
            const { jwtDecode } = await import('jwt-decode');

            interface DecodedToken {
              id?: string;
              email?: string;
              firstName?: string;
              lastName?: string;
              role?: string;
              [key: string]: any;
            }

            let tokenData: DecodedToken | null = null;
            try {
              tokenData = jwtDecode<DecodedToken>(token);
            } catch (decodeError) {
              console.error('JWT decode error:', decodeError);
              return null;
            }

            if (!tokenData) return null;

            return {
              id: tokenData.id || 'user-id',
              email: tokenData.email || credentials.email,
              firstName: tokenData.firstName,
              lastName: tokenData.lastName,
              accessToken: token,
              refreshToken: token,
              role: tokenData.role,
              name: `${tokenData.firstName || ''} ${tokenData.lastName || ''}`.trim(),
              ...tokenData,
            };
          }
          return null;
        } catch (error) {
          console.error('Auth error:', error);
          return null;
        }
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.accessToken = user.accessToken;
        token.refreshToken = user.refreshToken;
        token.role = user.role;
        token.firstName = user.firstName;
        token.lastName = user.lastName;
        token.userId = user.id;
        token.user = {
          id: user.id,
          email: user.email,
          role: user.role,
          firstName: user.firstName,
          lastName: user.lastName,
          name: user.name,
        };
      }
      return token;
    },
    async session({ session, token }) {
      session.accessToken = token.accessToken;
      session.refreshToken = token.refreshToken;
      session.role = token.role;
      session.user = {
        ...session.user,
        id: (token.userId as string) || token.user?.id,
        role: token.role,
        firstName: token.firstName,
        lastName: token.lastName,
        ...token.user,
      };
      return session;
    },
    async redirect({ url, baseUrl }) {
      if (url === baseUrl || url === `${baseUrl}/login`) {
        return `${baseUrl}/dashboard`;
      }
      return url.startsWith(baseUrl) ? url : baseUrl;
    },
  },
  session: {
    strategy: 'jwt',
    maxAge: 30 * 24 * 60 * 60,
  },
  pages: {
    signIn: '/login',
    error: '/login',
  },
  secret: process.env.NEXTAUTH_SECRET || 'nexaforge_nextauth_dev_secret_change_in_production_2026',
};

const handler = NextAuth(authOptions);
export { handler as GET, handler as POST };
