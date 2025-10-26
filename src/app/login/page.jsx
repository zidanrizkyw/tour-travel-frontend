"use client"
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { useRouter } from 'next/navigation'
import React, { useState } from 'react'
import useLoginViewModel from './view-model/login-view-model'

const page = () => {
  const router = useRouter()
  const { login, loading, error } = useLoginViewModel()
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false) // ✅ State untuk toggle password

  const handleSubmit = async () => {
    const res = await login(username, password)
    if (res) {
      router.push("/admin/")
    }
  }

  return (
    <div className='flex justify-center items-center min-h-screen'>
      <div className='rounded-lg border shadow-md w-1/3 px-5 py-10'>
        <div className='flex flex-col justify-center items-center space-y-3'>
          <div className='flex justify-center items-center bg-black p-3 rounded-lg w-16'>
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" className='text-white'>
              <path fill="currentColor" d="M6 22q-.825 0-1.412-.587T4 20V10q0-.825.588-1.412T6 8h1V6q0-2.075 1.463-3.537T12 1t3.538 1.463T17 6v2h1q.825 0 1.413.588T20 10v10q0 .825-.587 1.413T18 22zm6-5q.825 0 1.413-.587T14 15t-.587-1.412T12 13t-1.412.588T10 15t.588 1.413T12 17M9 8h6V6q0-1.25-.875-2.125T12 3t-2.125.875T9 6z" />
            </svg>
          </div>
          <h1 className='text-2xl'>Welcome back</h1>
          <p className='text-sm'>Please sign in to your account</p>
        </div>
        <div className='mt-5 space-y-3'>
          <div className='space-y-2'>
            <Label htmlFor={'username'}>Username</Label>
            <Input
              id={'username'}
              type={'text'}
              placeholder={'Input Username'}
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
          </div>
          <div className='space-y-2'>
            <Label htmlFor={'password'}>Password</Label>
            {/* ✅ Wrapper dengan position relative */}
            <div className='relative'>
              <Input
                id={'password'}
                type={showPassword ? 'text' : 'password'} // ✅ Toggle type
                placeholder={'Input Password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className='pr-10' // ✅ Padding kanan untuk space icon
              />
              {/* ✅ Icon positioned absolute di dalam input */}
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className='absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700 focus:outline-none cursor-pointer'
              >
                {showPassword ? (
                  // Icon mata terbuka (show password)
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 16 16">
                    <g fill="currentColor">
                      <path d="M15.83 7.42C15.1 6.38 12.38 3 8 3S.9 6.38.17 7.42a.99.99 0 0 0 0 1.16C.9 9.62 3.62 13 8 13s7.1-3.38 7.83-4.42a.99.99 0 0 0 0-1.16M8 11c-1.65 0-3-1.35-3-3s1.35-3 3-3s3 1.35 3 3s-1.35 3-3 3"/>
                      <circle cx="8" cy="8" r="2"/>
                    </g>
                  </svg>
                ) : (
                  // Icon mata tertutup (hide password)
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24">
                    <path fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 9q-3.6 4-9 4T3 9m0 6l2.5-3.8M21 14.976L18.508 11.2M9 17l.5-4m5.5 4l-.5-4"/>
                  </svg>
                )}
              </button>
            </div>
          </div>
          {error && <p className="text-red-500 text-sm">{error}</p>}

          <Button className={'w-full'} onClick={handleSubmit} disabled={loading}>
            {loading ? "Signing in..." : "Sign in"}
          </Button>
        </div>
      </div>
    </div>
  )
}

export default page