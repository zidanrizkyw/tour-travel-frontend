"use client"
import { useState, useCallback } from "react"

export function useTourPackageViewModel() {
  const [packages, setPackages] = useState([])
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null)

  const normalizePayloadToArray = (result) => {
    const raw = result?.payload?.data ?? result?.payload ?? [];
    if (Array.isArray(raw)) return raw;
    if (raw == null) return [];
    return [raw];
  };

  const filterTourPackages = useCallback(async (continent, country) => {
    setLoading(true);
    setError(null);

    try {
      const res = await fetch("http://localhost:3001/tour-package/filter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ continent, country }),
      });

      if (!res.ok) {
        const errBody = await res.json().catch(() => null);
        const msg = errBody?.message ?? "Failed to filter tour packages";
        throw new Error(msg);
      }

      const result = await res.json();
      const arr = normalizePayloadToArray(result);
      
      // ✅ Set packages menjadi array kosong jika tidak ada data
      setPackages(arr.length > 0 ? arr : []);
      
      return result;
    } catch (err) {
      setError(err.message || "Unknown error");
      // ✅ Set packages ke array kosong saat error
      setPackages([]);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    packages,
    loading,
    error,
    filterTourPackages,
  }
}