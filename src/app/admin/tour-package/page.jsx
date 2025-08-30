"use client"
import Appbar from '@/components/layout/Appbar'
import React from 'react'
import TotalTour from './view/TotalTour'
import TourCard from './view/TourCard'
import Image from 'next/image'
import flayer from '../../../assets/FLYER.jpeg'

const page = () => {
    return (
        <div className="space-y-5">
            <div>
                <Appbar page={'Tour Package'} desc={'change your tour package'} nameButton={'Image'} onClick={() => setIsModalOpen(true)} />
                <hr className="mt-3" />
            </div>
            <TotalTour totalTour={'24'}/>
             <div className="border rounded-lg py-2 px-3 space-y-3">
                <h1>Tour Package</h1>
                <div className="grid grid-cols-3 gap-20">
                    <TourCard
                        image={<Image src={flayer} alt='image'/>}
                        title={'France Package'}
                        desc={'Lorem ipsum dolor sit amet, consectetur adipiscing elit'}
                        price={'20000'}
                    />
                    <TourCard
                        image={<Image src={flayer} alt='image'/>}
                        title={'France Package'}
                        desc={'Lorem ipsum dolor sit amet, consectetur adipiscing elit'}
                        price={'20000'}
                    />
                    <TourCard
                        image={<Image src={flayer} alt='image'/>}
                        title={'France Package'}
                        desc={'Lorem ipsum dolor sit amet, consectetur adipiscing elit'}
                        price={'20000'}
                    />
                    <TourCard
                        image={<Image src={flayer} alt='image'/>}
                        title={'France Package'}
                        desc={'Lorem ipsum dolor sit amet, consectetur adipiscing elit'}
                        price={'20000'}
                    />
                    <TourCard
                        image={<Image src={flayer} alt='image'/>}
                        title={'France Package'}
                        desc={'Lorem ipsum dolor sit amet, consectetur adipiscing elit'}
                        price={'20000'}
                    />
                    <TourCard
                        image={<Image src={flayer} alt='image'/>}
                        title={'France Package'}
                        desc={'Lorem ipsum dolor sit amet, consectetur adipiscing elit'}
                        price={'20000'}
                    />
                </div>
            </div>
        </div>
    )
}

export default page
