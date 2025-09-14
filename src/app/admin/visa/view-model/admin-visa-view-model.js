"use client"

import { useState, useCallback, useEffect } from "react"

export function useAdminVisaViewModel(refreshKey = 0) {
  const [visas, setVisas] = useState([])
  const [loadingVisa, setLoadingVisa] = useState(false)
  const [errorVisa, setErrorVisa] = useState(null)
  const [metadata, setMetadata] = useState({});

  // ✅ Get Visa
  const getVisas = useCallback(async (page = 1, limit = 5) => {
    setLoadingVisa(true)
    setErrorVisa(null)

    try {
      const res = await fetch(`http://localhost:3001/visa?page=${page}&limit=${limit}`)

      if (!res.ok) {
        throw new Error("Failed to fetch visas")
      }

      const result = await res.json()
      setVisas(result.payload.data || [])
      setMetadata(result.metadata || null)  // ✅ Simpan metadata
      return result
    } catch (err) {
      setErrorVisa(err.message || "Unknown error")
    } finally {
      setLoadingVisa(false)
    }
  }, [])

  // ✅ Create Visa
  const createVisa = useCallback(async (visaData) => {
    try {
      const formData = new FormData()
      formData.append("visaName", visaData.visaName)
      formData.append("processingTime", visaData.processingTime)
      formData.append("price", visaData.price)
      if (visaData.image) formData.append("image", visaData.image)
      if (visaData.filePdf) formData.append("filePdf", visaData.filePdf)

      const res = await fetch("http://localhost:3001/visa/upload", {
        method: "POST",
        body: formData,
      })

      if (!res.ok) {
        throw new Error("Failed to create visa")
      }

      const result = await res.json()
      // refresh data
      getVisas()
      return result
    } catch (err) {
      throw err
    }
  }, [getVisas])

  // ✅ Delete Visa
  const deleteVisa = useCallback(async (id) => {
    try {
      const res = await fetch(`http://localhost:3001/visa/delete/${id}`, {
        method: "DELETE",
      })

      if (!res.ok) {
        throw new Error("Failed to delete visa")
      }

      const result = await res.json()
      // refresh data
      getVisas()
      return result
    } catch (err) {
      throw err
    }
  }, [getVisas])

  // ✅ Auto fetch when refreshKey change
  useEffect(() => {
    getVisas()
  }, [getVisas, refreshKey])

  return {
    visas,
    loadingVisa,
    errorVisa,
    getVisas,
    createVisa,
    deleteVisa,
  }
}
