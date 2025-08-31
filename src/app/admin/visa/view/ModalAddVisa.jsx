"use client"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import Image from "next/image"

export default function ModalAddVisa({ isOpen, onClose, onSave }) {
  const [title, setTitle] = useState("")
  const [price, setPrice] = useState("")
  const [processTime, setProcessTime] = useState("")
  const [image, setImage] = useState(null)
  const [imagePreview, setImagePreview] = useState(null)
  const [detailFile, setDetailFile] = useState(null)

  const handleImageChange = (e) => {
    const file = e.target.files?.[0]
    if (file) {
      setImage(file)
      setImagePreview(URL.createObjectURL(file))
    }
  }

  const handleFileChange = (e) => {
    const file = e.target.files?.[0]
    if (file) setDetailFile(file)
  }

  const handleSave = () => {
    onSave({
      title,
      price,
      processTime,
      image,
      detailFile,
    })
    onClose()
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[500px] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Add Visa</DialogTitle>
          <DialogDescription>
            Isi data visa berikut lalu simpan.
          </DialogDescription>
        </DialogHeader>

        {/* Title */}
        <div className="space-y-2">
          <Label htmlFor="title">Title Visa</Label>
          <Input
            id="title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Enter visa title"
          />
        </div>

        {/* Price */}
        <div className="space-y-2">
          <Label htmlFor="price">Price</Label>
          <Input
            id="price"
            type="number"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            placeholder="Enter price"
          />
        </div>

        {/* Process Time */}
        <div className="space-y-2">
          <Label htmlFor="processTime">Process Time</Label>
          <Input
            id="processTime"
            value={processTime}
            onChange={(e) => setProcessTime(e.target.value)}
            placeholder="Enter process time"
          />
        </div>

        {/* Image Upload */}
        <div className="space-y-2">
          <Label htmlFor="image">Image Visa</Label>
          <Input
            id="image"
            type="file"
            accept="image/*"
            onChange={handleImageChange}
            className={'cursor-pointer'}
          />
          {imagePreview && (
            <Image
              src={imagePreview}
              alt="Preview"
              className="w-full h-40 object-cover rounded-md border mt-2"
            />
          )}
        </div>

        {/* Detail File */}
        <div className="space-y-2">
          <Label htmlFor="detail">Detail File</Label>
          <Input id="detail" type="file" onChange={handleFileChange} className={'cursor-pointer'}/>
          {detailFile && (
            <p className="text-sm text-gray-600 mt-1">
              Selected: {detailFile.name}
            </p>
          )}
        </div>

        <DialogFooter className="mt-4">
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button onClick={handleSave}>Save</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
