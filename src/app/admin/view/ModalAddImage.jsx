"use client"
import React, { useState } from "react"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import Image from "next/image"

const ModalAddImage = ({ isOpen, onClose, onSave, uploading }) => {
  const [selectedImage, setSelectedImage] = useState(null)
  const [fileData, setFileData] = useState(null)
  const [error, setError] = useState(null)

  const handleImageChange = (e) => {
    const file = e.target.files[0]
    if (file) {
      setSelectedImage(URL.createObjectURL(file)) // preview
      setFileData(file) // simpan file asli
      setError(null)
    }
  }

  const handleSave = async () => {
    if (!fileData) {
      setError("Please select an image before saving.")
      return
    }
    try {
      await onSave(fileData) // panggil upload dari view-model
      onClose()
      setSelectedImage(null)
      setFileData(null)
    } catch (err) {
      setError("Upload failed, please try again.")
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Upload Image</DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          <Input
            type="file"
            accept="image/*"
            onChange={handleImageChange}
            className="cursor-pointer"
          />

          {selectedImage && (
            <div>
              <Image
                src={selectedImage}
                alt="Preview"
                width={400}
                height={200}
                className="w-full h-48 object-cover rounded-lg"
              />
            </div>
          )}

          {error && <p className="text-red-500 text-sm">{error}</p>}
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={onClose} disabled={uploading}>
            Cancel
          </Button>
          <Button onClick={handleSave} disabled={uploading}>
            {uploading ? "Uploading..." : "Save"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

export default ModalAddImage
