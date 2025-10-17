"use client"

import Link from "next/link"
import { useState } from "react"
import type { Product } from "@/lib/slices/productsSlice"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

interface ProductCardProps {
  product: Product
  onDelete: () => void
}

export function ProductCard({ product, onDelete }: ProductCardProps) {
  const [isDeleting, setIsDeleting] = useState(false)

  const handleDelete = async () => {
    setIsDeleting(true)
    try {
      await onDelete()
    } finally {
      setIsDeleting(false)
    }
  }

  return (
    <Card className="flex flex-col h-full shadow-lg hover:shadow-2xl transition-all duration-300 border-border/30 overflow-hidden hover:border-primary/50 group">
      {product.image && (
        <div className="w-full h-40 sm:h-48 lg:h-52 overflow-hidden bg-gradient-to-br from-primary/10 to-accent/10 relative">
          <img
            src={product.image || "/placeholder.svg"}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
        </div>
      )}

      <CardHeader className="flex-1 space-y-2 sm:space-y-3 bg-gradient-to-b from-transparent to-primary/5">
        <CardTitle className="line-clamp-2 text-lg sm:text-xl group-hover:text-primary transition-colors">
          {product.name}
        </CardTitle>
        <CardDescription className="text-xs sm:text-sm">{product.category}</CardDescription>
      </CardHeader>

      <CardContent className="space-y-4 sm:space-y-5">
        <p className="text-xs sm:text-sm text-muted-foreground line-clamp-3 leading-relaxed">{product.description}</p>
        <p className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
          ${product.price.toFixed(2)}
        </p>

        <div className="flex gap-2 sm:gap-3 pt-2">
          <Link href={`/products/${product.id}`} className="flex-1">
            <Button
              variant="outline"
              className="w-full h-9 sm:h-10 text-xs sm:text-sm font-semibold bg-gradient-to-r from-blue-50 to-cyan-50 border-2 border-blue-300 text-blue-700 hover:from-blue-400 hover:to-cyan-400 hover:border-blue-400 hover:shadow-lg hover:shadow-blue-200 transition-all duration-300 active:scale-95"
            >
              View
            </Button>
          </Link>
          <Link href={`/products/${product.id}/edit`} className="flex-1">
            <Button className="w-full h-9 sm:h-10 text-xs sm:text-sm font-semibold bg-gradient-to-r from-purple-500 to-indigo-600 text-white hover:from-purple-600 hover:to-indigo-700 hover:shadow-lg hover:shadow-purple-400 transition-all duration-300 active:scale-95">
              Edit
            </Button>
          </Link>
          <Button
            onClick={handleDelete}
            disabled={isDeleting}
            className="flex-1 h-9 sm:h-10 text-xs sm:text-sm font-semibold bg-gradient-to-r from-red-500 to-rose-600 text-white hover:from-red-600 hover:to-rose-700 hover:shadow-lg hover:shadow-red-400 disabled:opacity-70 disabled:cursor-not-allowed transition-all duration-300 active:scale-95"
          >
            {isDeleting ? (
              <span className="flex items-center justify-center gap-1">
                <span className="inline-block animate-spin rounded-full h-3 w-3 border-2 border-current border-t-transparent"></span>
              </span>
            ) : (
              "Delete"
            )}
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
