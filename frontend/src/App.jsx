import { Suspense } from 'react';
import AppRoutes from './routes/AppRoutes.jsx';
import MainLayout from './layouts/MainLayout.jsx';

export default function App() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-black">
          <div className="h-12 w-12 animate-spin rounded-full border-4 border-primary-200 border-t-primary-500" />
        </div>
      }
    >
      <MainLayout>
        <AppRoutes />
      </MainLayout>
    </Suspense>
  );
}




