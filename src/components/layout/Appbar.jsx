"use client"
import Link from 'next/link'
import React from 'react'

const Appbar = ({ page, desc, nameButton, link, onClick }) => {
  return (
    <div className=''>
      <div className='flex justify-between'>
        <h1 className='text-xl'>{page}</h1>
        {
          link ? (
            <Link href={link}>
              <div className='flex space-x-2 bg-black text-white  hover:bg-gray-600 py-1 px-2 rounded-lg items-center'>
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path fill="currentColor" d="M11 13H5v-2h6V5h2v6h6v2h-6v6h-2z" /></svg>
                <p>Add {nameButton}</p>
              </div>
            </Link>
          ) : (
            <div className='flex space-x-2 bg-black text-white hover:bg-gray-600 py-1 px-2 rounded-lg items-center cursor-pointer' onClick={onClick}>
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path fill="currentColor" d="M11 13H5v-2h6V5h2v6h6v2h-6v6h-2z" /></svg>
              <p>Add {nameButton}</p>
            </div>
          )
        }

      </div>
      <h1 className='text-gray-400'>{desc}</h1>
    </div>
  )
}

export default Appbar
