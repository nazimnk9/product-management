"use client"

import { useEffect, useState } from "react"
import { useDispatch, useSelector } from "react-redux"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { fetchProducts, setSearchQuery, setCurrentPage, deleteProduct } from "@/lib/slices/productsSlice"
import { logout } from "@/lib/slices/authSlice"
import type { AppDispatch, RootState } from "@/lib/store"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import { ProductCard } from "@/components/product-card"
import { DeleteConfirmationModal } from "@/components/delete-confirmation-modal"
import { Pagination } from "@/components/pagination"
import { BeautifulLoader } from "@/components/beautiful-loader"

export default function ProductsPage() {
  const dispatch = useDispatch<AppDispatch>()
  const router = useRouter()
  const { items, loading, error, currentPage, totalPages, searchQuery } = useSelector(
    (state: RootState) => state.products,
  )
  const token = useSelector((state: RootState) => state.auth.token)
  const [deleteId, setDeleteId] = useState<string | null>(null)
  const [isLoggingOut, setIsLoggingOut] = useState(false)

  useEffect(() => {
    if (!token) {
      router.push("/login")
      return
    }
    dispatch(fetchProducts({ token, page: currentPage, search: searchQuery }))
  }, [dispatch, token, currentPage, searchQuery, router])

  const handleSearch = (value: string) => {
    dispatch(setSearchQuery(value))
    dispatch(setCurrentPage(1))
  }

  const handleDelete = async () => {
    if (!deleteId || !token) return
    await dispatch(deleteProduct({ token, id: deleteId }))
    setDeleteId(null)
    dispatch(fetchProducts({ token, page: 1, search: searchQuery }))
  }

  const handleLogout = async () => {
    setIsLoggingOut(true)
    dispatch(logout())
    router.push("/login")
  }

  return (
    <div className="min-h-screen bg-gradient-subtle">
      <header className="sticky top-0 z-50 border-b border-border/30 bg-gradient-to-r from-card via-card to-card/95 backdrop-blur-xl supports-[backdrop-filter]:bg-card/60 shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-5">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                Products
              </h1>
              <p className="text-xs sm:text-sm text-muted-foreground mt-1">Manage your product catalog</p>
            </div>
            <Button
              onClick={handleLogout}
              disabled={isLoggingOut}
              className="w-full sm:w-auto bg-gradient-to-r from-orange-500 to-red-600 text-white hover:from-orange-600 hover:to-red-700 hover:shadow-lg hover:shadow-orange-400 disabled:opacity-70 disabled:cursor-not-allowed transition-all duration-300 active:scale-95 font-semibold"
            >
              {isLoggingOut ? (
                <span className="flex items-center gap-2">
                  <span className="inline-block animate-spin rounded-full h-4 w-4 border-2 border-current border-t-transparent"></span>
                  Logging out...
                </span>
              ) : (
                "Logout"
              )}
            </Button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 lg:py-10">
        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mb-8 lg:mb-10">
          <Input
            placeholder="Search products by name..."
            value={searchQuery}
            onChange={(e) => handleSearch(e.target.value)}
            className="flex-1 h-11 sm:h-12 text-base border-2 border-primary/30 focus:border-primary focus:ring-primary/20 transition-all"
          />
          <Link href="/products/create" className="w-full sm:w-auto">
            <Button className="w-full sm:w-auto h-11 sm:h-12 font-semibold bg-gradient-to-r from-green-500 to-emerald-600 text-white hover:from-green-600 hover:to-emerald-700 hover:shadow-lg hover:shadow-green-400 transition-all duration-300 active:scale-95">
              <span className="hidden sm:inline">+ Create Product</span>
              <span className="sm:hidden">+ Create</span>
            </Button>
          </Link>
        </div>

        {loading && (
          <div className="text-center py-12 sm:py-16 lg:py-20">
            <BeautifulLoader />
          </div>
        )}

        {error && (
          <Card className="border-destructive/30 bg-destructive/5 mb-6 shadow-md">
            <CardContent className="pt-6">
              <p className="text-destructive text-sm sm:text-base font-medium">{error}</p>
            </CardContent>
          </Card>
        )}

        {!loading && items.length > 0 && (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5 lg:gap-6 mb-8 lg:mb-10">
              {items.map((product) => (
                <ProductCard key={product.id} product={product} onDelete={() => setDeleteId(product.id)} />
              ))}
            </div>

            {totalPages > 1 && (
              <div className="flex justify-center">
                <Pagination
                  currentPage={currentPage}
                  totalPages={totalPages}
                  onPageChange={(page) => dispatch(setCurrentPage(page))}
                />
              </div>
            )}
          </>
        )}

        {!loading && items.length === 0 && (
          <Card className="border-border/30 shadow-lg">
            <CardContent className="pt-8 sm:pt-12 pb-8 sm:pb-12 text-center">
              <div className="space-y-4">
                <div className="text-5xl sm:text-6xl">📦</div>
                <p className="text-muted-foreground text-sm sm:text-base font-medium">No products found</p>
                <p className="text-muted-foreground text-xs sm:text-sm">
                  {searchQuery ? "Try adjusting your search" : "Create your first product to get started"}
                </p>
                {!searchQuery && (
                  <Link href="/products/create">
                    <Button className="mt-4 bg-gradient-to-r from-green-500 to-emerald-600 text-white hover:from-green-600 hover:to-emerald-700 hover:shadow-lg hover:shadow-green-400 transition-all duration-300 active:scale-95">
                      Create Your First Product
                    </Button>
                  </Link>
                )}
              </div>
            </CardContent>
          </Card>
        )}
      </main>

      <DeleteConfirmationModal
        isOpen={deleteId !== null}
        onConfirm={handleDelete}
        onCancel={() => setDeleteId(null)}
        title="Delete Product"
        description="Are you sure you want to delete this product? This action cannot be undone."
      />
    </div>
  )
}
