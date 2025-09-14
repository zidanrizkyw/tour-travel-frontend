import { Button } from '@/components/ui/button'
import React from 'react'

const CardVisa = ({ image, visaName, processTime, price, filePdf, onDelete }) => {
    return (
        <div className='space-y-3 border rounded-lg p-3 shadow-sm'>
            {/* Gambar */}
            <div className='rounded-lg overflow-hidden'>
                {image}
            </div>

            {/* Info Visa */}
            <div className='space-y-2'>
                <p className='font-bold text-lg'>{visaName}</p>

                <div className='flex justify-between'>
                    <p className='text-sm text-gray-600'>Processing Time:</p>
                    <p className='text-sm font-medium'>{processTime} days</p>
                </div>

                <div className='flex justify-between'>
                    <p className='text-sm text-gray-600'>Price:</p>
                    <p className='text-sm font-medium'>IDR {price}</p>
                </div>

                {/* Link PDF */}
                {filePdf && (
                    <a
                        href={filePdf}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex text-gray-500 space-x-1 text-sm items-center hover:text-gray-700 cursor-pointer"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24">
                            <path fill="currentColor" d="M13 9V3.5L18.5 9M6 2c-1.11 0-2 .89-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6z" />
                        </svg>
                        <p>Detail Package PDF</p>
                    </a>
                )}
            </div>

            {/* Tombol Delete */}
            <Button
                className='w-full'
                variant={'destructive'}
                onClick={onDelete}
            >
                Delete
            </Button>
        </div>
    )
}

export default CardVisa
