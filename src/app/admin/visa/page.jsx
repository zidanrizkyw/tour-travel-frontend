"use client"
import Appbar from '@/components/layout/Appbar'
import React, { useEffect, useState } from 'react'
import TotalVisa from './view/TotalVisa'
import CardVisa from './view/CardVisa'
import ModalAddVisa from './view/ModalAddVisa'
import { useRouter } from 'next/navigation'


// ⬇️ Shadcn Pagination
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationPrevious,
  PaginationNext,
  PaginationEllipsis,
} from "@/components/ui/pagination"
import { useAdminVisaViewModel } from './view-model/admin-visa-view-model'
import Image from 'next/image'

const Page = () => {
  const [open, setOpen] = useState(false)
  const router = useRouter()
  const [authChecked, setAuthChecked] = useState(false)

  // state untuk pagination
  const [page, setPage] = useState(1)
  const [limit] = useState(5)

  const {
    visas,
    loadingVisa,
    errorVisa,
    createVisa,
    getVisas,
    deleteVisa,
    metadata,     
  } = useAdminVisaViewModel()

  // handler setelah save
  const handleSaveVisa = async (data) => {
    try {
      await createVisa(data)
      await getVisas(page, limit) // refresh setelah create
      console.log("Visa berhasil dibuat:", data)
    } catch (err) {
      console.error("Gagal create visa:", err)
    }
  }

  useEffect(() => {
    const token = localStorage.getItem("token")
    if (!token) {
      router.push("/login")
    } else {
      setAuthChecked(true)
      getVisas(page, limit) // fetch saat page berubah
    }
  }, [router, page])

  if (!authChecked) return <p>Checking authentication...</p>

  return (
    <div className='space-y-5'>
      <div>
        <Appbar
          page={'Visa'}
          desc={'change your Visa'}
          nameButton={'Visa'}
          onClick={() => setOpen(true)}
        />
        <hr className="mt-3" />
      </div>

      <TotalVisa totalVisa={visas.length} />

      <div className="border rounded-lg py-2 px-3 space-y-3">
        <h1>Visa</h1>
        {loadingVisa && <p>Loading visa...</p>}
        {errorVisa && <p className="text-red-500">{errorVisa}</p>}

        <div className="grid grid-cols-3 gap-20">
          {visas.map((visa) => (
            <CardVisa
              key={visa.id}
              image={<Image src={`http://localhost:3001${visa.image}`} alt={visa.visaName} width={400} height={250} unoptimized/>}
              price={visa.price}
              processTime={visa.processingTime}
              visaName={visa.visaName}
              filePdf={`http://localhost:3001${visa.filePdf}`}
              onDelete={async () => {
                await deleteVisa(visa.id)
                await getVisas(page, limit) // refresh setelah delete
              }}
            />
          ))}
        </div>

        {/* Pagination */}
        <div className="flex justify-end mt-6">
          <Pagination>
            <PaginationContent className="ml-auto">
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

      <ModalAddVisa
        isOpen={open}
        onClose={() => setOpen(false)}
        onSave={handleSaveVisa}
      />
    </div>
  )
}

export default Page
