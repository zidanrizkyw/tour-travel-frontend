"use client"
import { useState, useCallback } from "react"

export function useVisaViewModel() {
  const [visas, setVisas] = useState([])
  const [loadingVisa, setLoadingVisa] = useState(false)
  const [errorVisa, setErrorVisa] = useState(null)

  // ✅ Fetch all Visa (tanpa pagination)
  const getVisas = useCallback(async () => {
    setLoadingVisa(true)
    setErrorVisa(null)

    try {
      const res = await fetch("http://localhost:3001/visa")

      if (!res.ok) {
        throw new Error("Failed to fetch Visa")
      }

      const result = await res.json()
      setVisas(result.payload?.data || result.payload || [])

      return result
    } catch (err) {
      setErrorVisa(err.message || "Unknown error")
    } finally {
      setLoadingVisa(false)
    }
  }, [])

  return {
    visas,
    loadingVisa,
    errorVisa,
    getVisas,
  }
}
