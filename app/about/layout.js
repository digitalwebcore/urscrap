import Navbar from "@/components/Navbar/Navbar";


export default function AboutLayout({ children }) {

  return (
   <div>
    <main>
        <Navbar />
         {children}
    </main>
    </div>
  );
}
