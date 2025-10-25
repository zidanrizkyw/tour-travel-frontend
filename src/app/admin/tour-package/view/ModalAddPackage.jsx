"use client"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import Image from "next/image"

export function ModalAddPackage({ isOpen, onClose, onSave }) {
  const [packageName, setPackageName] = useState("")
  const [desc, setDesc] = useState("")
  const [price, setPrice] = useState("")
  const [continent, setContinent] = useState("")
  const [country, setCountry] = useState("")
  const [image, setImage] = useState(null)
  const [imagePreview, setImagePreview] = useState(null)
  const [filePackage, setFilePackage] = useState(null)

  const handleImageChange = (e) => {
    const file = e.target.files?.[0]
    if (file) {
      setImage(file)
      setImagePreview(URL.createObjectURL(file))
    }
  }

  const handleFileChange = (e) => {
    const file = e.target.files?.[0]
    if (file) setFilePackage(file)
  }

  const handleSave = () => {
    onSave({
      package_name: packageName,
      description: desc,
      price,
      continent,
      country,
      image,
      filePackage,
    })
    onClose()
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[500px] max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Add Tour Package</DialogTitle>
          <DialogDescription>
            Isi data tour package berikut lalu simpan.
          </DialogDescription>
        </DialogHeader>

        {/* Package Name */}
        <div className="space-y-2">
          <Label htmlFor="package_name">Title Tour</Label>
          <Input
            id="package_name"
            value={packageName}
            onChange={(e) => setPackageName(e.target.value)}
            placeholder="Enter tour title"
          />
        </div>

        {/* Description */}
        <div className="space-y-2">
          <Label htmlFor="desc">Description Tour</Label>
          <Textarea
            id="desc"
            value={desc}
            onChange={(e) => setDesc(e.target.value)}
            placeholder="Enter description"
          />
        </div>

        {/* Price */}
        <div className="space-y-2">
          <Label htmlFor="price">Price Tour</Label>
          <Input
            id="price"
            type="number"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            placeholder="Enter price"
          />
        </div>

        {/* Continent */}
        <div className="space-y-2">
          <Label htmlFor="continent">Continent Tour</Label>
          <Textarea
            id="continent"
            value={continent}
            onChange={(e) => setContinent(e.target.value)}
            placeholder="Enter continent"
          />
        </div>

        {/* Country */}
        <div className="space-y-2">
          <Label htmlFor="country">Country Tour</Label>
          <Textarea
            id="country"
            value={country}
            onChange={(e) => setCountry(e.target.value)}
            placeholder="Enter Country"
          />
        </div>

        {/* Image Upload */}
        <div className="space-y-2">
          <Label htmlFor="image">Image Tour</Label>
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
              width={300}
              height={160}
            />
          )}
        </div>

        {/* Detail File */}
        <div className="space-y-2">
          <Label htmlFor="filePackage">Detail Tour File</Label>
          <Input
            id="filePackage"
            type="file"
            accept=".pdf"
            onChange={handleFileChange}
            className={'cursor-pointer'}
          />
          {filePackage && (
            <p className="text-sm text-gray-600 mt-1">
              Selected: {filePackage.name}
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
