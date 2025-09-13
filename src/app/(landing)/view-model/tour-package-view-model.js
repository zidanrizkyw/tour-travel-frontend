"use client"
import { useState, useCallback } from "react"

export function useTourPackageViewModel() {
  const [packages, setPackages] = useState([])
  const [loadingTour, setLoadingTour] = useState(false)
  const [errorTour, setErrorTour] = useState(null)
  const [metadata, setMetadata] = useState(null)

  // Fetch Tour Packages
  const getTourPackages = useCallback(async (page = 1, limit = 5) => {
    setLoadingTour(true)
    setErrorTour(null)

    try {
      const res = await fetch(
        `http://localhost:3001/tour-package?page=${page}&limit=${limit}`
      )

      if (!res.ok) {
        throw new Error("Failed to fetch tour packages")
      }

      const result = await res.json()
      setPackages(result.payload.data || [])
      setMetadata(result.metadata || null)

      return result
    } catch (err) {
      setErrorTour(err.message || "Unknown error")
    } finally {
      setLoadingTour(false)
    }
  }, [])

  return {
    packages,
    loadingTour,
    errorTour,
    metadata,
    getTourPackages,
  }
}
