import { Button } from '@/components/ui/button'
import React from 'react'

const TourCard = ({ id, image, title, desc, price, filePackage, onDelete }) => {
    // ✅ Format harga ke bentuk currency
    const formattedPrice = new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR',
        minimumFractionDigits: 0,
    }).format(price);

    return (
        <div className='space-y-3 border rounded-lg p-3 bg-white shadow-lg'>
            <div className='w-full h-56 overflow-hidden rounded-lg bg-gray-100 flex items-center justify-center'>
                {/* Jika image dari prop sudah berupa <Image /> (Next.js), tambahkan className di sana */}
                {React.cloneElement(image, {
                    className: 'w-full h-full object-cover rounded-lg',
                })}
            </div>
            <div className='space-y-2'>
                <p className='font-bold text-lg'>{title}</p>
                <p className='text-sm'>{desc}</p>
                <p className='font-semibold text-lg'>{formattedPrice}</p>

                <a
                    href={filePackage}
                    target="_blank"
                    rel="noopener noreferrer"
                    className='inline-flex text-gray-500 space-x-1 text-sm items-center hover:border-b hover:border-gray-500 cursor-pointer'
                >
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24">
                        <path fill="currentColor" d="M13 9V3.5L18.5 9M6 2c-1.11 0-2 .89-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6z" />
                    </svg>
                    <p>Detail Package PDF</p>
                </a>
            </div>
            {onDelete && (
                <Button
                    className='w-full cursor-pointer hover:bg-red-300'
                    variant='destructive'
                    onClick={() => onDelete(id)}
                >
                    Delete
                </Button>
            )}
        </div>
    )
}

export default TourCard
