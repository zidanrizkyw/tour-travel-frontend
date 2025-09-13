"use client"
import { useState, useCallback } from "react";

export function useAdminTourPackageViewModel(refreshKey = 0) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);
  const [tourPackages, setTourPackages] = useState([]);
  const [metadata, setMetadata] = useState({});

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
      formData.append("image", data.image);
      formData.append("filePackage", data.filePackage);

      const res = await fetch("http://localhost:3001/tour-package/upload", {
        method: "POST",
        body: formData,
      });

      if (!res.ok) {
        throw new Error("Failed to create tour package");
      }

      const result = await res.json();
      setSuccess(true);

      // refetch list
      await getTourPackages();

      return result;
    } catch (err) {
      setError(err.message || "Unknown error");
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  // Get Tour Packages (with pagination)
  const getTourPackages = useCallback(async (page = 1, limit = 5) => {
    setLoading(true);
    setError(null);

    try {
      const res = await fetch(`http://localhost:3001/tour-package?page=${page}&limit=${limit}`);

      if (!res.ok) {
        throw new Error("Failed to fetch tour packages");
      }

      const result = await res.json();
      setTourPackages(result.payload.data || []);
      setMetadata(result.metadata || {});

      return result;
    } catch (err) {
      setError(err.message || "Unknown error");
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  // ✅ Delete Tour Package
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

      // refetch list setelah delete
      await getTourPackages();

      return result;
    } catch (err) {
      setError(err.message || "Unknown error");
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    loading,
    error,
    success,
    tourPackages,
    metadata,
    createTourPackage,
    getTourPackages,
    deleteTourPackage, // expose
  };
}
