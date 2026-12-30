
import PatientSidebar from '@/components/layout/PatientSidebar';
import { requireRole } from '@/lib/session';

export default async function Layout({ children }) {
  await requireRole(['PATIENT', 'ADMIN']);

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="flex min-h-screen">

        {/* Patient Sidebar */}
        <PatientSidebar />

        {/* Main Content */}
        <main className="min-w-0 flex-1 px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
          <div className="mx-auto w-full max-w-7xl">
            {children}
          </div>
        </main>

      </div>
    </div>
  );
}
