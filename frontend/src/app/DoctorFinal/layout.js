import "../styles/globals.css";
import { Toaster } from 'sonner'
import NavBar from "./navbar";
import SidebarProvider from "../components/sidebar-provider";


export const metadata = {
  title: "MediSync",
  description: "Telehealth prototype for appointments, consultations, and medical records.",
};

export default function RootLayout({ children }) {
  return (
    <section className="antialiased">
        
        <SidebarProvider>
        <NavBar />
        <div className="pt-20">
          {children}
          </div>
          <Toaster/>
          
        </SidebarProvider>

    </section>
  );
}