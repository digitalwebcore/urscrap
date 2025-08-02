// import Navbar from "@/components/Navbar/Navbar";
import Footer from "@/components/Footer/Footer";
import Navbar from "@/components/Navbar/Navbar";

export default function HomeLayout({ children }) {

  return (
   <div className="min-h-screen flex flex-col">
    <main className="flex-1">
        <Navbar />
         {children}
    </main>
    <Footer />
   </div>
  );
}
