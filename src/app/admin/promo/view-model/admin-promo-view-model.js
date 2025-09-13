"use client"
import { useEffect, useState, useCallback } from "react";

export function useAdminPromoViewModel(refreshKey = 0) {
  const [promos, setPromos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [uploading, setUploading] = useState(false);

  // Fetch Gallery
  const fetchPromo = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("http://localhost:3001/promo");
      const json = await res.json();
      setPromos(json.payload.data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  const uploadPromoImage = useCallback(
    async (file) => {
      const formData = new FormData();
      formData.append("image", file);

      setUploading(true);
      try {
        const res = await fetch("http://localhost:3001/promo/upload", {
          method: "POST",
          body: formData,
        });

        if (!res.ok) throw new Error("Failed to upload image");

        const result = await res.json();
    
        await fetchPromo();
        return result;
      } catch (err) {
        setError(err.message);
        throw err;
      } finally {
        setUploading(false);
      }
    },
    [fetchPromo]
  );

  
  const deletePromoImage = useCallback(
    async (id) => {
      try {
        const res = await fetch(`http://localhost:3001/promo/delete/${id}`, {
          method: "DELETE",
        });

        if (!res.ok) throw new Error("Failed to delete image");

        const result = await res.json();
    
        await fetchPromo();
        return result;
      } catch (err) {
        setError(err.message);
        throw err;
      }
    },
    [fetchPromo]
  );

  useEffect(() => {
    fetchPromo();
  }, [fetchPromo, refreshKey]);

  return {
    promos,
    loading,
    error,
    uploading,
    uploadPromoImage,
    deletePromoImage, // 🔥 ditambahkan
    refetch: fetchPromo,
  };
}
