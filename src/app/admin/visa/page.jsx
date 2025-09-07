"use client"
import Appbar from '@/components/layout/Appbar'
import React, { useEffect, useState } from 'react'
import TotalVisa from './view/TotalVisa'
import CardVisa from './view/CardVisa'
import Image from 'next/image'
import flyer from '../../../assets/FLYER.jpeg'
import ModalAddVisa from './view/ModalAddVisa'
import { useRouter } from 'next/navigation'

const page = () => {
    const [open, setOpen] = useState(false)
    const router = useRouter()
    const [loading, setLoading] = useState(true)

    // handler setelah save
    const handleSaveVisa = (data) => {
        console.log("Visa data saved:", data)
        // 👉 di sini bisa langsung kirim ke API pakai fetch/axios
    }

    useEffect(() => {
        const token = localStorage.getItem("token")
        if (!token) {
            router.push("/login")
        } else {
            setLoading(false)
        }
    }, [router])

    if (loading) return <p>Loading...</p>
    return (
        <div className='space-y-5'>
            <div>
                <Appbar page={'Visa'} desc={'change your Visa'} nameButton={'Visa'} onClick={() => setOpen(true)} />
                <hr className="mt-3" />
            </div>
            <TotalVisa totalVisa={'24'} />
            <div className="border rounded-lg py-2 px-3 space-y-3">
                <h1>Visa</h1>
                <div className="grid grid-cols-3 gap-20">
                    <CardVisa
                        image={<Image src={flyer} alt='image' />}
                        price={'20000'}
                        processTime={'5-7'}
                        visaName={'England'}
                    />
                </div>
            </div>
            <ModalAddVisa
                isOpen={open}
                onClose={() => setOpen(false)}
                onSave={handleSaveVisa}
            />
        </div>
    )
}

export default page
