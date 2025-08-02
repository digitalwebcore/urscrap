import SellerSidebar from "@/components/SellerSidebar";


export default function SellerLayout({ children }) {
  return (
    <div className="min-h-screen bg-purple-50">
      <div className="flex">
        <SellerSidebar />
        <div className="flex-1 lg:ml-0">
          {children}
        </div>
      </div>
    </div>
  );
}