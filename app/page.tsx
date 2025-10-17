"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { useSelector } from "react-redux"
import type { RootState } from "@/lib/store"

export default function Home() {
  const router = useRouter()
  const token = useSelector((state: RootState) => state.auth.token)

  useEffect(() => {
    if (token) {
      router.push("/products")
    } else {
      router.push("/login")
    }
  }, [token, router])

  return null
}
