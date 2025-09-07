"use client"

import { useState, useEffect } from "react"

export function useGalleryViewModel() {
  const [gallery, setGallery] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const fetchGallery = async () => {
    try {
      setLoading(true)
      const res = await fetch("http://localhost:3001/gallery") // endpoint API kamu
      if (!res.ok) throw new Error("Gagal mengambil data gallery")
      const result = await res.json()

      const data = result?.payload?.data || []
      setGallery(data)
    } catch (err) {
      setError(err.message || "Terjadi kesalahan")
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchGallery()
  }, [])

  return { gallery, loading, error }
}
