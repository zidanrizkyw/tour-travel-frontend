"use client"
import Appbar from '@/components/layout/Appbar'
import React, { useEffect, useState } from 'react'
import TotalTour from './view/TotalTour'
import TourCard from './view/TourCard'
import Image from 'next/image'
import { ModalAddPackage } from './view/ModalAddPackage'
import { useRouter } from 'next/navigation'
import { useAdminTourPackageViewModel } from './view-model/admin-tour-package-view-model'
import {
    Pagination,
    PaginationContent,
    PaginationEllipsis,
    PaginationItem,
    PaginationLink,
    PaginationNext,
    PaginationPrevious,
} from "@/components/ui/pagination"

const Page = () => {
    const [open, setOpen] = useState(false)
    const [authChecked, setAuthChecked] = useState(false);
    const [page, setPage] = useState(1)
    const limit = 5

    const router = useRouter()
    const {
        createTourPackage,
        getTourPackages,
        deleteTourPackage,   // ✅ ambil function delete
        loading,
        error,
        success,
        tourPackages,
        metadata
    } = useAdminTourPackageViewModel()

    const handleSave = async (pkg) => {
        try {
            await createTourPackage(pkg)
            await getTourPackages(page, limit) // refetch
        } catch (err) {
            alert("Gagal membuat tour package: " + err.message)
        }
    }

    const handleDelete = async (id) => {
        try {
            await deleteTourPackage(id)
            await getTourPackages(page, limit) // refetch setelah delete
        } catch (err) {
            alert("Gagal menghapus tour package: " + err.message)
        }
    }

    useEffect(() => {
        const token = localStorage.getItem("token")
        if (!token) {
            router.push("/login")
        } else {
            setAuthChecked(true);
            getTourPackages(page, limit)
        }
    }, [router, page])

    if (!authChecked) return <p>Checking authentication...</p>;
    return (
        <div className="space-y-5">
            <div>
                <Appbar
                    page={'Tour Package'}
                    desc={'Change your tour package'}
                    nameButton={'Add Tour Package'}
                    onClick={() => setOpen(true)}
                />
                <hr className="mt-3" />
            </div>

            <TotalTour totalTour={metadata?.total || tourPackages.length} />

            <div className="border rounded-lg py-2 px-3 space-y-3">
                <h1 className="font-semibold text-lg">Tour Package</h1>

                {loading && <p>Loading...</p>}
                {error && <p className="text-red-500">{error}</p>}

                <div className="grid grid-cols-3 gap-10">
                    {tourPackages.map((pkg) => (
                        <TourCard
                            key={pkg.id}
                            id={pkg.id}                        // ✅ kirim id
                            image={
                                <Image
                                    src={`http://localhost:3001${pkg.image}`}
                                    alt={pkg.package_name}
                                    width={400}
                                    height={250}
                                    className="rounded-lg object-cover"
                                    unoptimized
                                />
                            }
                            title={pkg.package_name}
                            desc={pkg.description}
                            price={pkg.price}
                            filePackage={`http://localhost:3001${pkg.filePackage}`}
                            onDelete={handleDelete}          // ✅ pasang handler
                        />
                    ))}
                </div>

                {/* Pagination */}
                <div className="flex justify-end mt-6">
                    <Pagination>
                        <PaginationContent className={'ml-auto'}>
                            <PaginationItem>
                                <PaginationPrevious
                                    href="#"
                                    onClick={() => setPage((prev) => Math.max(1, prev - 1))}
                                />
                            </PaginationItem>

                            {Array.from({ length: metadata?.totalPages || 1 }, (_, i) => (
                                <PaginationItem key={i + 1}>
                                    <PaginationLink
                                        href="#"
                                        isActive={page === i + 1}
                                        onClick={() => setPage(i + 1)}
                                    >
                                        {i + 1}
                                    </PaginationLink>
                                </PaginationItem>
                            ))}

                            {metadata?.totalPages > 5 && <PaginationEllipsis />}

                            <PaginationItem>
                                <PaginationNext
                                    href="#"
                                    onClick={() =>
                                        setPage((prev) =>
                                            metadata?.totalPages
                                                ? Math.min(metadata.totalPages, prev + 1)
                                                : prev + 1
                                        )
                                    }
                                />
                            </PaginationItem>
                        </PaginationContent>
                    </Pagination>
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

export default Page
