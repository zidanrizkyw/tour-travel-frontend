import { Button } from '@/components/ui/button'
import React from 'react'

const TourCard = ({ image, title, desc, price}) => {
    return (
        <div className='space-y-3'>
            <div className='rounded-lg'>
                {image}
            </div>
            <div className='space-y-2'>
                <p className='font-bold text-lg'>{title}</p>
                <p className='text-sm'>{desc}</p>
                <p className='font-semibold text-lg'>IDR {price}</p>
                <div className='inline-flex text-gray-500 space-x-1 text-sm items-center hover:border-b hover:border-gray-500 cursor-pointer'>
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24"><path fill="currentColor" d="M13 9V3.5L18.5 9M6 2c-1.11 0-2 .89-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6z"/></svg>
                    <p>Detail Package PDF</p>
                </div>
            </div>
            <Button className='w-full' variant={'destructive'}>Delete</Button>
        </div>
    )
}

export default TourCard
