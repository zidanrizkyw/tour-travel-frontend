"use client"
import { Input } from "@/components/ui/input";
import React, { useState } from "react";

const ModalAddImage = ({ isOpen, onClose, onSave }) => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [fileData, setFileData] = useState(null);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setSelectedImage(URL.createObjectURL(file)); // buat preview
      setFileData(file); // simpan file asli
    }
  };

  const handleSave = () => {
    if (fileData) {
      onSave(fileData); // kirim file ke parent
    }
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">
      <div className="bg-white w-[400px] rounded-xl shadow-lg p-6">
        <h2 className="text-xl font-semibold mb-4">Upload Image</h2>

        <Input
          type="file"
          accept="image/*"
          onChange={handleImageChange}
          className="mb-4 cursor-pointer"
        />

        {selectedImage && (
          <div className="mb-4">
            <img
              src={selectedImage}
              alt="Preview"
              className="w-full h-48 object-cover rounded-lg"
            />
          </div>
        )}

        <div className="flex justify-end space-x-3">
          <button
            className="px-4 py-2 rounded-lg bg-gray-300 hover:bg-gray-400"
            onClick={onClose}
          >
            Cancel
          </button>
          <button
            className="px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700"
            onClick={handleSave}
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
};

export default ModalAddImage;
