"use client"
import { useState, useCallback } from "react"

export function useVisaViewModel() {
  const [visas, setVisas] = useState([])
  const [loadingVisa, setLoadingVisa] = useState(false)
  const [errorVisa, setErrorVisa] = useState(null)
  const [metadataVisa, setMetadataVisa] = useState(null)

  // Fetch Tour Packages
  const getVisas = useCallback(async (page = 1, limit = 5) => {
    setLoadingVisa(true)
    setErrorVisa(null)

    try {
      const res = await fetch(
        `http://localhost:3001/visa?page=${page}&limit=${limit}`
      )

      if (!res.ok) {
        throw new Error("Failed to fetch Visa")
      }

      const result = await res.json()
      setVisas(result.payload.data || [])
      setMetadataVisa(result.metadata || null)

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
    metadataVisa,
    getVisas,
  }
}
