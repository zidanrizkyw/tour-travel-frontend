"use client"
import React from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'

const Sidebar = () => {
  const router = useRouter()

  const handleLogout = () => {
    localStorage.removeItem("token")
    localStorage.removeItem("user")
  
    router.push("/login")
  }

  const menus = [
    {
      name: "Gallery", href: "/admin", icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path fill="currentColor" d="M5 21q-.825 0-1.412-.587T3 19V5q0-.825.588-1.412T5 3h14q.825 0 1.413.588T21 5v14q0 .825-.587 1.413T19 21zm0-2h14V5H5zm1-2h12l-3.75-5l-3 4L9 13zm-1 2V5z" /></svg>
      )
    },
    {
      name: "Tour Package", href: "/admin/tour-package", icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path fill="currentColor" d="M5 22V2h2v2h14l-2 5l2 5H7v8zm7.5-11q.825 0 1.413-.587T14.5 9t-.587-1.412T12.5 7t-1.412.588T10.5 9t.588 1.413T12.5 11" /></svg>
      )
    },
    {
      name: "Promo", href: "/admin/promo", icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><g fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5"><path d="M14.926 2.911L8.274 6.105a2.43 2.43 0 0 1-1.617.182a8 8 0 0 0-.695-.14C4.137 5.94 3 7.384 3 9.045v.912c0 1.66 1.137 3.105 2.962 2.896a7 7 0 0 0 .695-.139a2.43 2.43 0 0 1 1.617.183l6.652 3.193c1.527.733 2.291 1.1 3.142.814c.852-.286 1.144-.899 1.728-2.125a12.17 12.17 0 0 0 0-10.556c-.584-1.226-.876-1.84-1.728-2.125c-.851-.286-1.615.08-3.142.814" /><path d="M11.458 20.77L9.967 22c-3.362-2.666-2.951-3.937-2.951-9H8.15c.46 2.86 1.545 4.216 3.043 5.197c.922.604 1.112 1.876.265 2.574M7.5 12.5v-6" /></g></svg>
      )
    },
    {
      name: "Visa", href: "/admin/visa", icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path fill="currentColor" fillRule="evenodd" d="M5.756 6.342C4.344 5.56 2.733 4.93.931 4.494l.059-.35h7.407c.997.036 1.804.355 2.082 1.422l1.61 7.743v.001l.48 2.335l4.497-11.491h4.865L14.7 20.974l-4.86.005z" /></svg>
      )
    }
  ]

  return (
    <div className='flex flex-col h-full'>
      <h1 className='text-2xl'>Dashboard Admin</h1>
      <hr className='mt-3' />
      <div className='space-y-5 mt-10'>
        {menus.map((menu, i) => (
          <Link key={i} href={menu.href}>
            <div className='flex space-x-2 rounded-lg hover:bg-black hover:text-white py-2 px-3 cursor-pointer'>
              {menu.icon}
              <p>{menu.name}</p>
            </div>
          </Link>
        ))}
      </div>
      <div className="mt-auto" onClick={handleLogout}>
        <div className='flex space-x-2 rounded-lg hover:bg-black hover:text-white py-2 px-3 cursor-pointer'>
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path fill="currentColor" d="M5 21q-.825 0-1.412-.587T3 19V5q0-.825.588-1.412T5 3h7v2H5v14h7v2zm11-4l-1.375-1.45l2.55-2.55H9v-2h8.175l-2.55-2.55L16 7l5 5z" /></svg>
          <p>Logout</p>
        </div>
      </div>

    </div>
  )
}

export default Sidebar
