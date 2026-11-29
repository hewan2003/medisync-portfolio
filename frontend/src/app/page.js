import { API_BASE_URL } from "@/lib/api";
import Button from "./components/button";
import Card from "./components/card";
import { ArrowUpRight } from 'lucide-react';
import Link from "next/link";
import { cookies } from "next/headers";
import { Hospital, BarChart3, FileText, Bot, Shield, Zap } from 'lucide-react'

export default async function Home() {
  const cookieStore = await cookies();
  const cookieHeader = cookieStore.get("auth_token")?.value ?? "";

  let isLoggedIn = false;
  let role = null;
  try {
    const res = await fetch(
      `${API_BASE_URL}/auth/get_user`,
      {
        method: "GET",
        headers: {
          cookie: `auth_token=${cookieHeader}`, // forward cookie
        },
        cache: "no-store", // always fetch fresh
      }
    );

    if (res.ok) {
      const data = await res.json();
      isLoggedIn = data.authenticated ?? false;
      role = data.role ?? null; // make sure we grab role (doctor / user)
    } else {
      isLoggedIn = false;
      role = null;
    }
  } catch (error) {
    console.error("Failed to fetch auth status:", error);
    isLoggedIn = false;
    role = null;
  }

  // compute the correct dashboard link
  const dashboardLink = (role === "doctor" ? "/DoctorFinal" : "/dashboard");

  return (
    <main className="items-center justify-center overflow-x-hidden relative bg-gradient-to-r from-[#71A164]/50 to-[#EDAD53]/50">
      
     <section className="relative flex items-center justify-center mb-2">
     <section className="bg-white pt-60 min-h-[110vh] md:min-h-[110vh] font-sans w-full flex flex-col items-center gap-6">
       <h1 className="text-4xl text-center font-semibold z-20">Get <span className="font-serif italic ">Premium</span> Care, 24/7</h1>
       <p className="text-lg text-center font-medium w-90 z-20 mb-4">We provide around-the-clock, hassle-free access to the best specialized doctors & your complete health records. </p>
       <Link href="/search">
       <Button className="text-white bg-[#092d13] mb-15 flex justify-between space-x-4 hover:bg-[#092d13]/90"><p>Get Started</p> <ArrowUpRight className="text-white"/>
       </Button>
       </Link>
      
       
      </section>
     
      <section className="absolute top-140">
      <section className="relative w-[90vw] h-[60vh] md:w-[60vw] overflow-hidden bg-[#a4c086] rounded-3xl shadow-xl border border-white border-8">
      <div className="w-[50vw] md:w-[70vw] h-full rounded-2xl overflow-hidden">
          <div className="flex h-full flex-col justify-center gap-4 p-8 text-[#092d13] sm:p-12">
            <h2 className="text-3xl font-semibold">MediSync</h2>
            <p className="max-w-sm">Find a doctor, manage appointments, and keep consultation records together.</p>
          </div>
        </div>
      
      </section>
      

      </section>
     </section>
      


      <section id="about" className="py-16 min-h-screen bg-white pt-[40vh]">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="flex flex-col justify-center items-center mb-12">
       <h2 className="font-sans font-bold text-sm text-green-800/70 tracking-widest mb-4">WHY MEDISYNC?</h2>
       <h1 className="text-3xl font-sans">We offer more than a product.</h1>
       <h2 className="font-sans text-xl"> We offer a <span className="font-serif italic">support system:</span></h2>
       </div>
        {/* Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12  font-sans">
          
          {/* Hospital Network Card */}
          <div className="group font-sans relative bg-gradient-to-br from-[#092d13]/30 to-[#a4c086] rounded-[2rem] overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2">
            <div className="p-8 lg:p-12 h-[500px] flex flex-col justify-between relative z-10">
              
              <div className="self-end">
                <div className="w-16 h-16 rounded-2xl bg-[#092d13]/40 backdrop-blur-sm flex items-center justify-center group-hover:bg-white/30 transition-colors duration-500">
                  <Hospital className="w-8 h-8 text-[#092d13]" strokeWidth={1.5} />
                </div>
              </div>

              <div className="my-8">
                <div className="text-6xl lg:text-7xl font-medium text-[#092d13] leading-none tracking-tighter">
                  100<span className="text-4xl text-[#92d13]/80">+</span>
                </div>
                <div className="text-xl font-light text-[#092d13]/90 mt-2 tracking-wide">Trusted Hospitals</div>
              </div>

              <div className="flex items-center gap-6 text-sm text-[#92d13]/80">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-[#92d13]/80"></div>
                  <span className="font-medium">24/7 Support</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-[#92d13]/80"></div>
                  <span className="font-medium">500+ Doctors</span>
                </div>
              </div>
            </div>

            
          </div>

          {/* Smart Dashboard Card */}
          <div className="group relative bg-gradient-to-br from-[#f3c788] to-[#e6b871] rounded-[2rem] overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2">
            <div className="p-8 lg:p-12 h-[500px] flex flex-col justify-between relative z-10">
              
              <div className="self-end">
                
                <div className="w-12 h-12 rounded-xl bg-orange-700/20 backdrop-blur-sm flex items-center justify-center">
                  <BarChart3 className="w-6 h-6 text-white" strokeWidth={1.5} />
                </div>
              </div>

              <div className="my-8">
                <div className="text-4xl lg:text-5xl font-medium text-orange-700 leading-tight tracking-tight">
                  Smart<br />Dashboard
                </div>
                <div className="text-lg font-light text-orange-700/80 mt-3 tracking-wide">Insights</div>
              </div>

              
            </div>
          </div>

          {/* Centralized Records Card */}
          <div className="group relative bg-gradient-to-br from-[#092d13]/30 to-[#a4c086] rounded-[2rem] overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2">
            <div className="p-8 lg:p-12 h-[500px] flex flex-col justify-between relative z-10">
              
              <div className="self-end">
            
                <div className="w-12 h-12 rounded-xl bg-[#092d13]/20 backdrop-blur-sm flex items-center justify-center">
                  <FileText className="w-6 h-6 text-[#092d13]" strokeWidth={1.5} />
                </div>
              </div>

              <div className="my-8">
                <div className="text-4xl lg:text-5xl font-medium text-[#092d13] leading-tight tracking-tight">
                  Centralized<br />Records
                </div>
                <div className="text-lg font-light text-[#092d13]/80 mt-3 tracking-wide">Your Data, Secure & Accessible</div>
              </div>

              <div className="flex items-center gap-6 text-sm text-[#092d13]/80">
                <div className="flex items-center gap-2">
                  <Shield className="w-4 h-4 text-[#092d13]" strokeWidth={1.5} />
                  <span className="font-light">HIPAA Secure</span>
                </div>
                <div className="flex items-center gap-2">
                  <Zap className="w-4 h-4 text-[#092d13]" strokeWidth={1.5} />
                  <span className="font-light">Instant Access</span>
                </div>
              </div>
            </div>

          
          </div>

          {/* AI Assistance Card */}
          <div className="group relative bg-gradient-to-br from-[#f3c788] to-[#e6b871] rounded-[2rem] overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2">
            <div className="p-8 lg:p-12 h-[500px] flex flex-col justify-between relative z-10">
              
              <div className="self-end">
            
                <div className="w-16 h-16 rounded-2xl bg-orange-700/20 backdrop-blur-sm flex items-center justify-center group-hover:bg-white/30 transition-colors duration-500">
                  <Bot className="w-8 h-8 text-white" strokeWidth={1.5} />
                </div>
              </div>

              <div className="my-8">
                <div className="text-4xl lg:text-5xl font-medium text-orange-700 leading-tight tracking-tight">
                  AI<br />Assistance
                </div>
                <div className="text-lg font-light text-orange-700/80 mt-3 tracking-wide">24/7 Support</div>
              </div>

              <div className="text-sm text-orange-700/80">
                <span className="text-sm font-semibold font-light text--orange-700">Instant AI Support &lt;1s</span>
              </div>
            </div>
          </div>

        </div>
      </div>
      </section>

      <section id="services" className="overflow-x-hidden relative min-h-screen w-full bg-[#092d13] pb-8">
        <div className="w-full pl-10">
          <h2 className="text-2xl mt-20 mb-4 font-medium text-background text-green-200 font-sans">
            Explore Our Services
          </h2>
          <div className="flex flex-wrap gap-2 w-full">
            <Card title="Book An Appointment" iconLink="/search" />
            
            <Card
              title="Medical Record"
              iconLink={isLoggedIn ? dashboardLink : "/signup"}
            />

            <Card title="Become A Member" iconLink="/signup" />
          </div>
        </div>
      </section>
      
    

     
    </main>
  );
}
