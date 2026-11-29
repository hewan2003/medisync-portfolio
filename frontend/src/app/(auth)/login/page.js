'use client'
import { API_BASE_URL } from "@/lib/api";

import { useState } from 'react'
import { Eye, EyeOff, Mail, Lock, Stethoscope, Heart, Shield, Activity, ArrowRight } from 'lucide-react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'

export default function LoginPage() {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [loginData, setLoginData] = useState({
    email: '',
    password: ''
  })

  const handleLogin = async (e) => {
    e.preventDefault();
    setIsLoading(true);
  
    try {
      const response = await fetch(
        `${API_BASE_URL}/auth/login`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            username: loginData.email,
            password: loginData.password,
          }),
          credentials: "include", // include cookies if backend uses them
        }
      );
  
      if (!response.ok) {
        throw new Error("Login failed");
      }
  
  
      router.push("/");

    } catch (error) {
      console.error("Login error:", error.message);
      alert("Login failed. Check credentials");
    } finally {
      setIsLoading(false);
    }
  };
  

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden" style={{ background: 'linear-gradient(135deg, #E6F0E6 0%, #C5DDC5 50%, #E6F0E6 100%)' }}>
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-20 opacity-20"><Heart className="h-32 w-32 text-[#092D13]" /></div>
        <div className="absolute bottom-20 right-20 opacity-20"><Activity className="h-24 w-24 text-[#092D13]" /></div>
        <div className="absolute top-1/2 left-10 opacity-20"><Shield className="h-16 w-16 text-[#092D13]" /></div>
        <div className="absolute top-10 right-1/3 opacity-20"><Stethoscope className="h-20 w-20 text-[#092D13]" /></div>

        <div className="absolute bottom-1/3 left-1/4 opacity-10">
          <div className="w-64 h-64 rounded-full" style={{
            background: 'radial-gradient(circle, rgba(9, 45, 19, 0.3) 0%, transparent 70%)',
            filter: 'blur(40px)'
          }}></div>
        </div>
        <div className="absolute top-1/4 right-1/4 opacity-10">
          <div className="w-48 h-48 rounded-full" style={{
            background: 'radial-gradient(circle, rgba(9, 45, 19, 0.3) 0%, transparent 70%)',
            filter: 'blur(30px)'
          }}></div>
        </div>
      </div>

      <div className="w-full max-w-md shadow-2xl relative z-10 rounded-lg p-6"
        style={{
          background: 'rgba(230, 240, 230, 0.6)',
          backdropFilter: 'blur(15px) saturate(150%)',
          border: '1px solid rgba(9, 45, 19, 0.15)',
          boxShadow: '0 25px 50px -12px rgba(9, 45, 19, 0.25), inset 0 1px 0 rgba(230, 240, 230, 0.4)'
        }}
      >
        <div className="text-center mb-6">
          <div className="flex items-center justify-center mb-4">
            <div className="p-3 rounded-full shadow-lg"
              style={{ background: 'linear-gradient(135deg, #092D13, #4B7486)' }}
            >
              <Stethoscope className="h-8 w-8 text-[#E6F0E6]" />
            </div>
          </div>
          <h1 className="text-2xl font-bold text-[#092D13]">Welcome Back</h1>
          <p className="text-[#092D13]/80">Sign in to your MediSync account</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label htmlFor="login-email" className="block mb-1 text-[#092D13]">Email Address</label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-[#092D13]/70" />
              <input
                id="login-email"
                type="email"
                placeholder="doctor@example.com"
                className="pl-10 h-11 w-full rounded-lg border bg-[#E6F0E6]/20 border-[#092D13]/40 text-[#092D13] placeholder:text-[#092D13]/60 focus:ring-2 outline-none"
                value={loginData.email}
                onChange={(e) => setLoginData({ ...loginData, email: e.target.value })}
                required
              />
            </div>
          </div>

          <div>
            <label htmlFor="login-password" className="block mb-1 text-[#092D13]">Password</label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-[#092D13]/70" />
              <input
                id="login-password"
                type={showPassword ? 'text' : 'password'}
                placeholder="Enter your secure password"
                className="pl-10 pr-10 h-11 w-full rounded-lg border bg-[#E6F0E6]/20 border-[#092D13]/40 text-[#092D13] placeholder:text-[#092D13]/60 focus:ring-2 outline-none"
                value={loginData.password}
                onChange={(e) => setLoginData({ ...loginData, password: e.target.value })}
                required
              />
              <button
                type="button"
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-[#092D13]/70 hover:opacity-70"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
              </button>
            </div>
          </div>

          <div className="flex justify-between items-center text-sm">
            <label className="flex items-center space-x-2 text-[#092D13]">
              <input type="checkbox" className="accent-[#4B7486]" />
              <span>Remember me</span>
            </label>
            <a href="#" className="text-[#4B7486] hover:underline">Forgot password?</a>
          </div>

          <button
            type="submit"
            className="w-full h-11 rounded-lg font-semibold bg-gradient-to-r from-[#A4C086] to-[#4B7486] text-[#E6F0E6] hover:shadow-lg hover:scale-105 transition-all"
            disabled={isLoading}
          >
            {isLoading ? (
              <div className="flex items-center justify-center gap-2">
                <div className="w-4 h-4 border-2 border-[#E6F0E6] border-t-transparent rounded-full animate-spin"></div>
                Signing in...
              </div>
            ) : (
              'Sign In to MediSync'
            )}
          </button>
        </form>

        <div className="my-6 text-center">
          <div className="relative my-4">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full "></div>
            </div>
            <div className="relative flex justify-center">
              <span className="px-4 py-1 text-[#092D13]/80 bg-[#E6F0E6]/20 rounded-md">New to MediSync?</span>
            </div>
          </div>

          <Link
            href='/signup'
            className="w-full h-11 rounded-lg border-2 border-[#092D13]/20 text-[#092D13] bg-[#E6F0E6]/20 hover:shadow-md hover:scale-105 transition-all flex items-center justify-center gap-2"
          >
            <span>Create Your Account</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div> 

        <div className="text-center text-[#092D13]/80 flex items-center justify-center gap-2 mt-2">
          <Shield className="h-4 w-4 text-[#4B7486]" />
          <span>HIPAA Compliant & Secure</span>
        </div>
      </div>
    </div>
  )
}
