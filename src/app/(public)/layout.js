import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';

import VisitPopup from "@/components/common/VisitPopup"; 

export default function PublicLayout({ children }) {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <div className="flex-1">{children}</div>
        <VisitPopup /> 
      <Footer />
    </div>
  );
}