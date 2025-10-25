"use client";
import { useState, useCallback } from "react";

export function useAdminTourPackageViewModel(refreshKey = 0) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);
  const [tourPackages, setTourPackages] = useState([]);

  const normalizePayloadToArray = (result) => {
    // result.payload bisa:
    // - { data: [...] }  (kita pakai .data)
    // - [...]            (payload langsung array)
    // - {} / null / undefined
    const raw = result?.payload?.data ?? result?.payload ?? [];
    if (Array.isArray(raw)) return raw;
    if (raw == null) return [];
    return [raw];
  };

  // Create Tour Package
  const createTourPackage = useCallback(async (data) => {
    setLoading(true);
    setError(null);
    setSuccess(false);

    try {
      const formData = new FormData();
      formData.append("package_name", data.package_name);
      formData.append("description", data.description);
      formData.append("price", data.price);
      formData.append("continent", data.continent);
      formData.append("country", data.country);
      if (data.image) formData.append("image", data.image);
      if (data.filePackage) formData.append("filePackage", data.filePackage);

      const res = await fetch("http://localhost:3001/tour-package/upload", {
        method: "POST",
        body: formData,
      });

      if (!res.ok) {
        throw new Error("Failed to create tour package");
      }

      const result = await res.json();
      setSuccess(true);

      // refresh data setelah create
      await getTourPackages();

      return result;
    } catch (err) {
      setError(err.message || "Unknown error");
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  // Get all Tour Packages (tanpa pagination)
  const getTourPackages = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const res = await fetch("http://localhost:3001/tour-package");
      if (!res.ok) {
        throw new Error("Failed to fetch tour packages");
      }
      const result = await res.json();
      const arr = normalizePayloadToArray(result);
      setTourPackages(arr);
      return result;
    } catch (err) {
      setError(err.message || "Unknown error");
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  // Filter Tour Packages by Continent & Country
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
        // masih baca body untuk dapat pesan error server jika ada
        const errBody = await res.json().catch(() => null);
        const msg = errBody?.message ?? "Failed to filter tour packages";
        throw new Error(msg);
      }

      const result = await res.json();
      const arr = normalizePayloadToArray(result);
      setTourPackages(arr);
      return result;
    } catch (err) {
      setError(err.message || "Unknown error");
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  // Delete Tour Package
  const deleteTourPackage = useCallback(async (id) => {
    setLoading(true);
    setError(null);
    setSuccess(false);

    try {
      const res = await fetch(`http://localhost:3001/tour-package/delete/${id}`, {
        method: "DELETE",
      });

      if (!res.ok) {
        throw new Error("Failed to delete tour package");
      }

      const result = await res.json();
      setSuccess(true);

      // refresh data setelah delete
      await getTourPackages();

      return result;
    } catch (err) {
      setError(err.message || "Unknown error");
      throw err;
    } finally {
      setLoading(false);
    }
  }, [getTourPackages]);

  return {
    loading,
    error,
    success,
    tourPackages,
    createTourPackage,
    getTourPackages,
    filterTourPackages,
    deleteTourPackage,
  };
}
