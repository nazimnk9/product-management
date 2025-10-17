"use client"

import { useRouter } from "next/navigation"
import { useSelector, useDispatch } from "react-redux"
import Link from "next/link"
import { createProduct } from "@/lib/slices/productsSlice"
import type { AppDispatch, RootState } from "@/lib/store"
import { ProductForm } from "@/components/product-form"
import type { Product } from "@/lib/slices/productsSlice"

export default function CreateProductPage() {
  const router = useRouter()
  const dispatch = useDispatch<AppDispatch>()
  const token = useSelector((state: RootState) => state.auth.token)

  const handleSubmit = async (data: Omit<Product, "id">) => {
    if (!token) return
    const result = await dispatch(createProduct({ token, product: data }))
    if (result.meta.requestStatus === "fulfilled") {
      router.push("/products")
    }
  }

  return (
    <div className="min-h-screen gradient-subtle relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-accent/10 rounded-full blur-3xl translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl -translate-x-1/2 translate-y-1/2"></div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 lg:py-10 relative z-10">
        <Link
          href="/products"
          className="inline-flex items-center text-primary hover:text-primary/80 transition-colors mb-6 sm:mb-8 text-sm sm:text-base font-semibold group"
        >
          <span className="group-hover:-translate-x-1 transition-transform">←</span>
          <span className="ml-2">Back to Products</span>
        </Link>

        <div className="mb-6 sm:mb-8">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent mb-2">
            Create New Product
          </h1>
          <p className="text-muted-foreground text-sm sm:text-base">Add a new product to your catalog</p>
        </div>

        <ProductForm onSubmit={handleSubmit} title="Product Details" />
      </div>
    </div>
  )
}
