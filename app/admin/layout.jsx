import AdminSidebar from '@/components/AdminSidebar';

export default function AdminLayout({ children }) {
  return (
    <div className="min-h-screen bg-purple-50">
      <div className="flex">
        <AdminSidebar />
        <div className="flex-1 lg:ml-0">
          {children}
        </div>
      </div>
    </div>
  );
}