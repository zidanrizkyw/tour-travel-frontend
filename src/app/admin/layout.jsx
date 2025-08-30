import Sidebar from '@/components/layout/Sidebar'
import React from 'react'

const layoutAdmin = ({children}) => {
  return (
    <div className='flex'>
      <div className='w-[30%] h-screen py-5 px-3 border-r'>
          <Sidebar/>
      </div>
      <div className='w-full h-screen overflow-y-auto py-5 px-7'>
        {children}
      </div>
    </div>
  )
}

export default layoutAdmin
