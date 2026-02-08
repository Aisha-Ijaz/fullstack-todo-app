// frontend/src/app/dashboard/layout.js
import ProtectedRoute from '@/src/components/auth/protected-route';
import Header from '@/src/components/layout/header';

export default function DashboardLayout({ children }) {
  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-gray-50">
        <Header />
        <main className="container mx-auto py-6 px-4 sm:px-6 lg:px-8">
          {children}
        </main>
      </div>
    </ProtectedRoute>
  );
}