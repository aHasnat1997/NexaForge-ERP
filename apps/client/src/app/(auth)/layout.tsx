export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <main className="min-h-screen bg-gradient-to-br from-teal-50 via-white to-amber-50">
      {children}
    </main>
  );
}
