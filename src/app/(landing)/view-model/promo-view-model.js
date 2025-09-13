"use client"

import { useState, useEffect } from "react"

export function usePromoViewModel() {
  const [promo, setPromo] = useState([])
  const [loadingPromo, setLoadingPromo] = useState(true)
  const [errorPromo, setErrorPromo] = useState(null)

  const fetchPromo = async () => {
    try {
      setLoadingPromo(true)
      const res = await fetch("http://localhost:3001/promo") // endpoint API kamu
      if (!res.ok) throw new Error("Gagal mengambil data promo")
      const result = await res.json()

      const data = result?.payload?.data || []
      setPromo(data)
    } catch (err) {
      setErrorPromo(err.message || "Terjadi kesalahan")
    } finally {
      setLoadingPromo(false)
    }
  }

  useEffect(() => {
    fetchPromo()
  }, [])

  return { promo, loadingPromo, errorPromo }
}
