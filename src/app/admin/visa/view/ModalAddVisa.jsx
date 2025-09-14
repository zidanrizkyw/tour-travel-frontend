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
  const [visaName, setVisaName] = useState("")
  const [price, setPrice] = useState("")
  const [processingTime, setProcessingTime] = useState("")
  const [image, setImage] = useState(null)
  const [imagePreview, setImagePreview] = useState(null)
  const [filePdf, setFilePdf] = useState(null)

  const handleImageChange = (e) => {
    const file = e.target.files?.[0]
    if (file) {
      setImage(file)
      setImagePreview(URL.createObjectURL(file))
    }
  }

  const handleFileChange = (e) => {
    const file = e.target.files?.[0]
    if (file) setFilePdf(file)
  }

  const handleSave = () => {
    onSave({
      visaName,
      price,
      processingTime,
      image,
      filePdf,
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

        {/* Visa Name */}
        <div className="space-y-2">
          <Label htmlFor="visaName">Visa Name</Label>
          <Input
            id="visaName"
            value={visaName}
            onChange={(e) => setVisaName(e.target.value)}
            placeholder="Enter visa name"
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

        {/* Processing Time */}
        <div className="space-y-2">
          <Label htmlFor="processingTime">Processing Time</Label>
          <Input
            id="processingTime"
            value={processingTime}
            onChange={(e) => setProcessingTime(e.target.value)}
            placeholder="Enter processing time (ex: 5-7 days)"
          />
        </div>

        {/* Image Upload */}
        <div className="space-y-2">
          <Label htmlFor="image">Visa Image</Label>
          <Input
            id="image"
            type="file"
            accept="image/*"
            onChange={handleImageChange}
            className="cursor-pointer"
          />
          {imagePreview && (
            <Image
              src={imagePreview}
              alt="Preview"
              width={400}
              height={200}
              className="w-full h-40 object-cover rounded-md border mt-2"
            />
          )}
        </div>

        {/* Detail File (PDF) */}
        <div className="space-y-2">
          <Label htmlFor="filePdf">Visa Detail File (PDF)</Label>
          <Input
            id="filePdf"
            type="file"
            accept="application/pdf"
            onChange={handleFileChange}
            className="cursor-pointer"
          />
          {filePdf && (
            <p className="text-sm text-gray-600 mt-1">
              Selected: {filePdf.name}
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
