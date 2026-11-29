'use client'
import { API_BASE_URL } from "@/lib/api";

import { useState } from 'react'
import { Eye, EyeOff, Mail, Lock, User, Stethoscope, Heart, Shield, Activity, ArrowLeft, UserPlus } from 'lucide-react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'

export default function SignupPage() {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [signupData, setSignupData] = useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: ''
  })

  const handleSignup = async (e) => {
    e.preventDefault()
    setIsLoading(true)

    if (signupData.password !== signupData.confirmPassword) {
      alert('Passwords do not match')
      setIsLoading(false)
      return
    }

    try{
      const response = await fetch(`${API_BASE_URL}/auth/signup`,{
        method: 'POST',
        headers:{
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          username: signupData.email,
          password: signupData.password,
        }),
      });

      const data = await response.json();
      console.log("✅ Signup successful:", data);

      alert("Account created! You can now log in.");
      router.push('/login'); // Navigate to login page

    }catch(error){
      console.error("❌ Signup error:", error.message);
      alert(`Signup failed: ${error.message}`);
    }finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden" style={{ background: 'linear-gradient(135deg, #E6F0E6 0%, #C5DDC5 50%, #E6F0E6 100%)' }}>
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute  left-20 opacity-20"><Heart className="h-32 w-32 text-[#092D13]" /></div>
        <div className="absolute bottom-20 right-20 opacity-20"><Activity className="h-24 w-24 text-[#092D13]" /></div>
        <div className="absolute top-1/2 left-10 opacity-20"><Shield className="h-16 w-16 text-[#092D13]" /></div>
        <div className="absolute top-10 right-1/3 opacity-20"><Stethoscope className="h-20 w-20 text-[#092D13]" /></div>
        <div className="absolute bottom-1/3 left-1/4 opacity-10">
          <div className="w-64 h-64 rounded-full" style={{ 
            background: 'radial-gradient(circle, rgba(164, 192, 134, 0.3) 0%, transparent 70%)',
            filter: 'blur(40px)'
          }}></div>
        </div>
        <div className=" absolute top-1/4 right-1/4 opacity-10">
          <div className="w-48 h-48 rounded-full" style={{ 
            background: 'radial-gradient(circle, rgba(75, 116, 134, 0.3) 0%, transparent 70%)',
            filter: 'blur(30px)'
          }}></div>
        </div>
      </div>

      <div className=" absolute top-5 w-full max-w-md bg-white rounded-lg shadow-2xl p-8 relative z-10">
        <div className="text-center mb-6">
          <div className="flex items-center justify-center mb-4">
            <div className="p-3 rounded-full bg-[#092D13]">
              <UserPlus className="h-8 w-8 text-white" />
            </div>
          </div>
          <h2 className="text-2xl font-bold text-[#092D13]">Join MediSync</h2>
          <p className="text-sm text-gray-600">Create your account</p>
        </div>

        <form onSubmit={handleSignup} className="space-y-4 ">
          <div>
            <label className="block text-sm text-gray-700">Full Name</label>
            <div className="relative">
              <User className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
              <input
                type="text"
                required
                placeholder="Dr. John Smith"
                value={signupData.fullName}
                onChange={(e) => setSignupData({ ...signupData, fullName: e.target.value })}
                className="w-full pl-10 pr-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-[#092D13] text-black"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm text-gray-700">Email Address</label>
            <div className="relative">
              <Mail className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
              <input
                type="email"
                required
                placeholder="doctor@example.com"
                value={signupData.email}
                onChange={(e) => setSignupData({ ...signupData, email: e.target.value })}
                className="w-full pl-10 pr-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-[#092D13] text-black"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm text-gray-700">Password</label>
            <div className="relative">
              <Lock className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
              <input
                type={showPassword ? 'text' : 'password'}
                required
                placeholder="Create a secure password"
                value={signupData.password}
                onChange={(e) => setSignupData({ ...signupData, password: e.target.value })}
                className="w-full pl-10 pr-10 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-[#092D13] text-black"
              />
              <button
                type="button"
                className="absolute right-3 top-3 text-gray-500 "
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
              </button>
            </div>
          </div>

          <div>
            <label className="block text-sm text-gray-700">Confirm Password</label>
            <div className="relative">
              <Lock className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
              <input
                type={showConfirmPassword ? 'text' : 'password'}
                required
                placeholder="Confirm your password"
                value={signupData.confirmPassword}
                onChange={(e) => setSignupData({ ...signupData, confirmPassword: e.target.value })}
                className="w-full pl-10 pr-10 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-[#092D13] text-black"
              />
              <button
                type="button"
                className="absolute right-3 top-3 text-gray-500"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              >
                {showConfirmPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
              </button>
            </div>
          </div>

          <div className="flex items-start space-x-2 text-sm">
            <input type="checkbox" required className="mt-1" />
            <span className="text-gray-700">
              I agree to the{' '}
              <a href="#" className="text-[#092D13] hover:underline">Terms of Service</a>{' '}and{' '}
              <a href="#" className="text-[#092D13] hover:underline">Privacy Policy</a>
            </span>
          </div>

          <button
            type="submit"
            className="w-full bg-[#092D13] text-white py-2 rounded-md hover:bg-[#064220] transition"
            disabled={isLoading}
          >
            {isLoading ? 'Creating account...' : 'Create MediSync Account'}
          </button>
        </form>

        <div className="mt-6 text-center">
          <p className="text-sm text-gray-600">Already have an account?</p>
          <Link
            href='/login'
            className="mt-2 inline-flex items-center text-[#092D13] hover:underline"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />Go to Sign In
          </Link>
        </div>
      </div>
    </div>
  )
}