"use client"
import { useEffect, useState, useCallback } from "react";

export function useAdminGalleryViewModel(refreshKey = 0) {
  const [galleries, setGalleries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [uploading, setUploading] = useState(false);

  // Fetch Gallery
  const fetchGallery = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("http://localhost:3001/gallery");
      const json = await res.json();
      setGalleries(json.payload.data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  // Upload Gallery Image
  const uploadGalleryImage = useCallback(
    async (file) => {
      const formData = new FormData();
      formData.append("image", file);

      setUploading(true);
      try {
        const res = await fetch("http://localhost:3001/gallery/upload", {
          method: "POST",
          body: formData,
        });

        if (!res.ok) throw new Error("Failed to upload image");

        const result = await res.json();
        // setelah upload, fetch ulang gallery
        await fetchGallery();
        return result;
      } catch (err) {
        setError(err.message);
        throw err;
      } finally {
        setUploading(false);
      }
    },
    [fetchGallery]
  );

  // Delete Gallery Image
  const deleteGalleryImage = useCallback(
    async (id) => {
      try {
        const res = await fetch(`http://localhost:3001/gallery/delete/${id}`, {
          method: "DELETE",
        });

        if (!res.ok) throw new Error("Failed to delete image");

        const result = await res.json();
        // setelah delete, fetch ulang gallery
        await fetchGallery();
        return result;
      } catch (err) {
        setError(err.message);
        throw err;
      }
    },
    [fetchGallery]
  );

  useEffect(() => {
    fetchGallery();
  }, [fetchGallery, refreshKey]);

  return {
    galleries,
    loading,
    error,
    uploading,
    uploadGalleryImage,
    deleteGalleryImage, // 🔥 ditambahkan
    refetch: fetchGallery,
  };
}
