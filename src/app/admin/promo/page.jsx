"use client"
import Appbar from "@/components/layout/Appbar";
import Image from "next/image";
import CardTotalImage from "../view/CardTotalImage";
import CardImage from "../view/CardImage";
import ModalAddImage from "../view/ModalAddImage";
import { useEffect, useState } from "react";
import { useRouter } from 'next/navigation'
import { useAdminPromoViewModel } from "./view-model/admin-promo-view-model";

const page = () => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const router = useRouter()
    const [authChecked, setAuthChecked] = useState(false);
    const { promos, loading, error, uploadPromoImage, uploading, deletePromoImage } = useAdminPromoViewModel();

    useEffect(() => {
        const token = localStorage.getItem("token")
        if (!token) {
            router.push("/login")
        } else {
            setAuthChecked(true);
        }
    }, [router])

    if (!authChecked) return <p>Checking authentication...</p>;

    return (
        <div className="space-y-5">
            <div>
                <Appbar page={'Promo'} desc={'change your image promo'} nameButton={'Image'} onClick={() => setIsModalOpen(true)} />
                <hr className="mt-3" />
            </div>
            <CardTotalImage totalImage={promos.length} />
            <div className="border rounded-lg py-2 px-3 space-y-3">
                <h1>Images</h1>
                {loading && <p>Loading Promo...</p>}
                {error && <p className="text-red-500">Error: {error}</p>}

                {!loading && !error && promos.length === 0 && (
                    <p className="text-gray-500 text-sm italic">Belum ada promo tersedia.</p>
                )}

                <div className="grid grid-cols-3 gap-20">
                    {!loading &&
                        !error &&
                        promos.length > 0 &&
                        promos.map((item) => (
                            <CardImage
                                key={item.id}
                                image={
                                    <Image
                                        src={`http://localhost:3001${item.image}`}
                                        alt={`promo-${item.id}`}
                                        width={300}
                                        height={200}
                                        className="w-full h-[200px] rounded-lg object-cover"
                                        unoptimized
                                    />
                                }
                                onDelete={() => deletePromoImage(item.id)}
                                fileName={item.image.split("/").pop()}
                                createdAt={new Date(item.created_at).toLocaleDateString("id-ID", {
                                    day: "2-digit",
                                    month: "long",
                                    year: "numeric",
                                })}
                            />
                        ))}
                </div>
            </div>

            <ModalAddImage
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onSave={uploadPromoImage}
                uploading={uploading}
            />
        </div>
    )
}

export default page
