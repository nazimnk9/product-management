"use client"

import { useEffect, useState } from "react"
import { useRouter, useParams } from "next/navigation"
import { useSelector, useDispatch } from "react-redux"
import Link from "next/link"
import { deleteProduct, fetchProducts } from "@/lib/slices/productsSlice"
import type { AppDispatch, RootState } from "@/lib/store"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { DeleteConfirmationModal } from "@/components/delete-confirmation-modal"
import { BeautifulLoader } from "@/components/beautiful-loader"
import type { Product } from "@/lib/slices/productsSlice"

export default function ProductDetailsPage() {
  const router = useRouter()
  const params = useParams()
  const dispatch = useDispatch<AppDispatch>()
  const token = useSelector((state: RootState) => state.auth.token)
  const products = useSelector((state: RootState) => state.products.items)
  const [product, setProduct] = useState<Product | null>(null)
  const [showDeleteModal, setShowDeleteModal] = useState(false)
  const [loading, setLoading] = useState(true)
  const [isDeleting, setIsDeleting] = useState(false)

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

  const handleDelete = async () => {
    if (!product || !token) return
    setIsDeleting(true)
    try {
      await dispatch(deleteProduct({ token, id: product.id }))
      setShowDeleteModal(false)
      router.push("/products")
    } finally {
      setIsDeleting(false)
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
    <div className="min-h-screen gradient-subtle">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 lg:py-10">
        <Link
          href="/products"
          className="inline-flex items-center text-primary hover:text-primary/80 transition-colors mb-6 sm:mb-8 text-sm sm:text-base font-semibold group"
        >
          <span className="group-hover:-translate-x-1 transition-transform">←</span>
          <span className="ml-2">Back to Products</span>
        </Link>

        <Card className="shadow-2xl border-border/30 overflow-hidden">
          {product.image && (
            <div className="w-full h-48 sm:h-64 lg:h-80 overflow-hidden bg-gradient-to-br from-primary/10 to-accent/10 relative">
              <img
                src={product.image || "/placeholder.svg"}
                alt={product.name}
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
            </div>
          )}

          <CardHeader className="space-y-2 sm:space-y-3 bg-gradient-to-r from-primary/5 to-accent/5 border-b border-border/20">
            <div className="space-y-1">
              <CardTitle className="text-3xl sm:text-4xl lg:text-5xl text-balance">{product.name}</CardTitle>
              <CardDescription className="text-sm sm:text-base">{product.category}</CardDescription>
            </div>
          </CardHeader>

          <CardContent className="space-y-6 sm:space-y-8 pt-6 sm:pt-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8">
              <div className="space-y-2">
                <h3 className="text-xs sm:text-sm font-semibold text-muted-foreground uppercase tracking-widest">
                  Description
                </h3>
                <p className="text-sm sm:text-base text-foreground leading-relaxed">{product.description}</p>
              </div>

              <div className="space-y-2">
                <h3 className="text-xs sm:text-sm font-semibold text-muted-foreground uppercase tracking-widest">
                  Price
                </h3>
                <p className="text-4xl sm:text-5xl lg:text-6xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                  ${product.price.toFixed(2)}
                </p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 pt-4 border-t border-border/20">
              <Link href={`/products/${product.id}/edit`} className="flex-1">
                <Button className="w-full h-11 sm:h-12 font-semibold bg-gradient-to-r from-purple-500 to-indigo-600 text-white hover:from-purple-600 hover:to-indigo-700 hover:shadow-lg hover:shadow-purple-400 transition-all duration-300 active:scale-95">
                  Edit Product
                </Button>
              </Link>
              <Button
                onClick={() => setShowDeleteModal(true)}
                disabled={isDeleting}
                className="flex-1 h-11 sm:h-12 font-semibold bg-gradient-to-r from-red-500 to-rose-600 text-white hover:from-red-600 hover:to-rose-700 hover:shadow-lg hover:shadow-red-400 disabled:opacity-70 disabled:cursor-not-allowed transition-all duration-300 active:scale-95"
              >
                {isDeleting ? (
                  <span className="flex items-center justify-center gap-2">
                    <span className="inline-block animate-spin rounded-full h-4 w-4 border-2 border-current border-t-transparent"></span>
                    Deleting...
                  </span>
                ) : (
                  "Delete Product"
                )}
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      <DeleteConfirmationModal
        isOpen={showDeleteModal}
        onConfirm={handleDelete}
        onCancel={() => setShowDeleteModal(false)}
        title="Delete Product"
        description="Are you sure you want to delete this product? This action cannot be undone."
        isLoading={isDeleting}
      />
    </div>
  )
}
