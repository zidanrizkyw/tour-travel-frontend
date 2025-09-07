"use client"
import Appbar from '@/components/layout/Appbar'
import React, { useEffect, useState } from 'react'
import TotalTour from './view/TotalTour'
import TourCard from './view/TourCard'
import Image from 'next/image'
import flayer from '../../../assets/FLYER.jpeg'
import { ModalAddPackage } from './view/ModalAddPackage'
import { useRouter } from 'next/navigation'

const page = () => {
    const [open, setOpen] = useState(false)
    const router = useRouter()
    const [loading, setLoading] = useState(true)

    const handleSave = (pkg) => {
        console.log("New Tour Package:", pkg)
        // di sini bisa langsung kirim ke backend dengan FormData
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
        <div className="space-y-5">
            <div>
                <Appbar page={'Tour Package'} desc={'change your tour package'} nameButton={'Tour Package'} onClick={() => setOpen(true)} />
                <hr className="mt-3" />
            </div>
            <TotalTour totalTour={'24'} />
            <div className="border rounded-lg py-2 px-3 space-y-3">
                <h1>Tour Package</h1>
                <div className="grid grid-cols-3 gap-20">
                    <TourCard
                        image={<Image src={flayer} alt='image' />}
                        title={'France Package'}
                        desc={'Lorem ipsum dolor sit amet, consectetur adipiscing elit'}
                        price={'20000'}
                    />
                    <TourCard
                        image={<Image src={flayer} alt='image' />}
                        title={'France Package'}
                        desc={'Lorem ipsum dolor sit amet, consectetur adipiscing elit'}
                        price={'20000'}
                    />
                    <TourCard
                        image={<Image src={flayer} alt='image' />}
                        title={'France Package'}
                        desc={'Lorem ipsum dolor sit amet, consectetur adipiscing elit'}
                        price={'20000'}
                    />
                    <TourCard
                        image={<Image src={flayer} alt='image' />}
                        title={'France Package'}
                        desc={'Lorem ipsum dolor sit amet, consectetur adipiscing elit'}
                        price={'20000'}
                    />
                    <TourCard
                        image={<Image src={flayer} alt='image' />}
                        title={'France Package'}
                        desc={'Lorem ipsum dolor sit amet, consectetur adipiscing elit'}
                        price={'20000'}
                    />
                    <TourCard
                        image={<Image src={flayer} alt='image' />}
                        title={'France Package'}
                        desc={'Lorem ipsum dolor sit amet, consectetur adipiscing elit'}
                        price={'20000'}
                    />
                </div>
            </div>
            <ModalAddPackage
                isOpen={open}
                onClose={() => setOpen(false)}
                onSave={handleSave}
            />
        </div>
    )
}

export default page
