"use client"

import { useEffect, useState } from "react"
import { useRouter, useParams } from "next/navigation"
import { useSelector, useDispatch } from "react-redux"
import Link from "next/link"
import { updateProduct, fetchProducts } from "@/lib/slices/productsSlice"
import type { AppDispatch, RootState } from "@/lib/store"
import { ProductForm } from "@/components/product-form"
import type { Product } from "@/lib/slices/productsSlice"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { BeautifulLoader } from "@/components/beautiful-loader"

export default function EditProductPage() {
  const router = useRouter()
  const params = useParams()
  const dispatch = useDispatch<AppDispatch>()
  const token = useSelector((state: RootState) => state.auth.token)
  const products = useSelector((state: RootState) => state.products.items)
  const [product, setProduct] = useState<Product | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!token) {
      router.push("/login")
      return
    }

    const id = params.id as string
    const foundProduct = products.find((p) => p.id === id)

    if (foundProduct) {
      setProduct(foundProduct)
      setLoading(false)
    } else {
      dispatch(fetchProducts({ token, page: 1, search: "" })).then(() => {
        setLoading(false)
      })
    }
  }, [token, params.id, products, dispatch, router])

  const handleSubmit = async (data: Omit<Product, "id">) => {
    if (!product || !token) return
    const result = await dispatch(updateProduct({ token, id: product.id, product: data }))
    if (result.meta.requestStatus === "fulfilled") {
      router.push(`/products/${product.id}`)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-subtle flex items-center justify-center px-4">
        <BeautifulLoader />
      </div>
    )
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-gradient-subtle flex items-center justify-center px-4 py-8">
        <Card className="w-full max-w-md shadow-lg border-border/30">
          <CardContent className="pt-8 text-center space-y-4">
            <div className="text-5xl">🔍</div>
            <p className="text-muted-foreground text-sm sm:text-base font-medium">Product not found</p>
            <Link href="/products" className="inline-block">
              <Button className="bg-gradient-to-r from-blue-600 to-cyan-600 text-white hover:from-blue-700 hover:to-cyan-700 hover:shadow-lg hover:shadow-blue-400 transition-all duration-300 active:scale-95">
                Back to Products
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen gradient-subtle relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-accent/10 rounded-full blur-3xl translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl -translate-x-1/2 translate-y-1/2"></div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 lg:py-10 relative z-10">
        <Link
          href={`/products/${product.id}`}
          className="inline-flex items-center text-primary hover:text-primary/80 transition-colors mb-6 sm:mb-8 text-sm sm:text-base font-semibold group"
        >
          <span className="group-hover:-translate-x-1 transition-transform">←</span>
          <span className="ml-2">Back to Product</span>
        </Link>

        <div className="mb-6 sm:mb-8">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent mb-2">
            Edit Product
          </h1>
          <p className="text-muted-foreground text-sm sm:text-base">Update product information</p>
        </div>

        <ProductForm onSubmit={handleSubmit} title="Product Details" initialData={product} />
      </div>
    </div>
  )
}
