"use client"
import React, { useState } from 'react'

const useLoginViewModel = () => {
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState(null)

    const login = async (username, password) => {
        
    setLoading(true)
    setError(null)

    try {
      const res = await fetch("http://localhost:3001/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ username, password }),
      })

      if (!res.ok) {
        throw new Error("Invalid credentials")
      }

      const result = await res.json()

      // ambil token dari response
      const token = result?.payload?.data?.token
      const user = result?.payload?.data?.user

      if (!token) {
        throw new Error("Token tidak ditemukan di response")
      }

      // simpan ke localStorage
      localStorage.setItem("token", token)
      localStorage.setItem("user", JSON.stringify(user))

      return { token, user }
    } catch (err) {
      setError(err.message || "Something went wrong")
      return null
    } finally {
      setLoading(false)
    }
  }

  return { login, loading, error }
}

export default useLoginViewModel
