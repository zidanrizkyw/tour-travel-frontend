"use client"
import Appbar from "@/components/layout/Appbar";
import Image from "next/image";
import CardTotalImage from "../view/CardTotalImage";
import CardImage from "../view/CardImage";
import galeri1 from "../../../assets/galeri_1.jpeg"
import ModalAddImage from "../view/ModalAddImage";
import { useEffect, useState } from "react";
import { useRouter } from 'next/navigation'

const page = () => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [image, setImage] = useState(null);
    const router = useRouter()
    const [loading, setLoading] = useState(true)

    const handleSaveImage = (img) => {
        setImage(img);
    };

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
                <Appbar page={'Promo'} desc={'change your image promo'} nameButton={'Image'} onClick={() => setIsModalOpen(true)} />
                <hr className="mt-3" />
            </div>
            <CardTotalImage totalImage={'24'} />
            <div className="border rounded-lg py-2 px-3 space-y-3">
                <h1>Images</h1>
                <div className="grid grid-cols-3 gap-20">
                    <CardImage
                        image={<Image src={galeri1} alt="images" />}
                        fileName={'galeri.1.jpg'}
                        createdAt={'12 Januari 2020'}
                    />
                    <CardImage
                        image={<Image src={galeri1} alt="images" />}
                        fileName={'galeri.1.jpg'}
                        createdAt={'12 Januari 2020'}
                    />
                    <CardImage
                        image={<Image src={galeri1} alt="images" />}
                        fileName={'galeri.1.jpg'}
                        createdAt={'12 Januari 2020'}
                    />
                    <CardImage
                        image={<Image src={galeri1} alt="images" />}
                        fileName={'galeri.1.jpg'}
                        createdAt={'12 Januari 2020'}
                    />
                    <CardImage
                        image={<Image src={galeri1} alt="images" />}
                        fileName={'galeri.1.jpg'}
                        createdAt={'12 Januari 2020'}
                    />
                    <CardImage
                        image={<Image src={galeri1} alt="images" />}
                        fileName={'galeri.1.jpg'}
                        createdAt={'12 Januari 2020'}
                    />
                </div>
            </div>
            <ModalAddImage isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} onSave={handleSaveImage} />
        </div>
    )
}

export default page
