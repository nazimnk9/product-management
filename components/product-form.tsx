"use client"

import type React from "react"
import { useState } from "react"
import type { Product } from "@/lib/slices/productsSlice"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

interface ProductFormProps {
  onSubmit: (data: Omit<Product, "id">) => Promise<void>
  title: string
  initialData?: Product
}

interface FormData {
  name: string
  description: string
  price: string
  category: string
  image: string
}

interface FormErrors {
  name?: string
  description?: string
  price?: string
  category?: string
}

export function ProductForm({ onSubmit, title, initialData }: ProductFormProps) {
  const [formData, setFormData] = useState<FormData>({
    name: initialData?.name || "",
    description: initialData?.description || "",
    price: initialData?.price.toString() || "",
    category: initialData?.category || "",
    image: initialData?.image || "",
  })

  const [errors, setErrors] = useState<FormErrors>({})
  const [loading, setLoading] = useState(false)

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {}

    if (!formData.name.trim()) {
      newErrors.name = "Product name is required"
    }

    if (!formData.description.trim()) {
      newErrors.description = "Description is required"
    }

    if (!formData.price) {
      newErrors.price = "Price is required"
    } else if (isNaN(Number(formData.price)) || Number(formData.price) <= 0) {
      newErrors.price = "Price must be a positive number"
    }

    if (!formData.category.trim()) {
      newErrors.category = "Category is required"
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }))
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!validateForm()) return

    setLoading(true)
    try {
      await onSubmit({
        name: formData.name,
        description: formData.description,
        price: Number(formData.price),
        category: formData.category,
        image: formData.image || undefined,
      })
    } finally {
      setLoading(false)
    }
  }

  return (
    <Card className="shadow-2xl border-border/30 overflow-hidden">
      <CardHeader className="space-y-2 sm:space-y-3 bg-gradient-to-r from-primary/5 to-accent/5 border-b border-border/20">
        <CardTitle className="text-2xl sm:text-3xl bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent className="pt-6 sm:pt-8">
        <form onSubmit={handleSubmit} className="space-y-5 sm:space-y-6">
          <div className="space-y-2">
            <label htmlFor="name" className="text-sm font-semibold text-foreground">
              Product Name <span className="text-destructive">*</span>
            </label>
            <Input
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter product name"
              disabled={loading}
              className="h-11 sm:h-12 text-base border-2 border-primary/30 focus:border-primary focus:ring-primary/20 transition-all"
            />
            {errors.name && <p className="text-xs sm:text-sm text-destructive font-medium">{errors.name}</p>}
          </div>

          <div className="space-y-2">
            <label htmlFor="description" className="text-sm font-semibold text-foreground">
              Description <span className="text-destructive">*</span>
            </label>
            <textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Enter product description"
              disabled={loading}
              className="w-full px-3 py-2 sm:py-3 border-2 border-primary/30 rounded-lg bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary text-base resize-none transition-all"
              rows={5}
            />
            {errors.description && (
              <p className="text-xs sm:text-sm text-destructive font-medium">{errors.description}</p>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
            <div className="space-y-2">
              <label htmlFor="price" className="text-sm font-semibold text-foreground">
                Price <span className="text-destructive">*</span>
              </label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground font-semibold">$</span>
                <Input
                  id="price"
                  name="price"
                  type="number"
                  step="0.01"
                  value={formData.price}
                  onChange={handleChange}
                  placeholder="0.00"
                  disabled={loading}
                  className="h-11 sm:h-12 text-base pl-7 border-2 border-primary/30 focus:border-primary focus:ring-primary/20 transition-all"
                />
              </div>
              {errors.price && <p className="text-xs sm:text-sm text-destructive font-medium">{errors.price}</p>}
            </div>

            <div className="space-y-2">
              <label htmlFor="category" className="text-sm font-semibold text-foreground">
                Category <span className="text-destructive">*</span>
              </label>
              <Input
                id="category"
                name="category"
                value={formData.category}
                onChange={handleChange}
                placeholder="e.g., Electronics, Clothing"
                disabled={loading}
                className="h-11 sm:h-12 text-base border-2 border-primary/30 focus:border-primary focus:ring-primary/20 transition-all"
              />
              {errors.category && <p className="text-xs sm:text-sm text-destructive font-medium">{errors.category}</p>}
            </div>
          </div>

          <div className="space-y-2">
            <label htmlFor="image" className="text-sm font-semibold text-foreground">
              Image URL <span className="text-muted-foreground text-xs">(Optional)</span>
            </label>
            <Input
              id="image"
              name="image"
              value={formData.image}
              onChange={handleChange}
              placeholder="https://example.com/image.jpg"
              disabled={loading}
              className="h-11 sm:h-12 text-base border-2 border-primary/30 focus:border-primary focus:ring-primary/20 transition-all"
            />
          </div>

          <Button
            type="submit"
            className="w-full h-11 sm:h-12 text-base font-semibold bg-gradient-to-r from-green-500 to-emerald-600 text-white hover:from-green-600 hover:to-emerald-700 hover:shadow-lg hover:shadow-green-400 disabled:opacity-70 disabled:cursor-not-allowed transition-all duration-300 active:scale-95 mt-6 sm:mt-8"
            disabled={loading}
          >
            {loading ? (
              <span className="flex items-center gap-2">
                <span className="inline-block animate-spin rounded-full h-4 w-4 border-2 border-current border-t-transparent"></span>
                Saving...
              </span>
            ) : (
              "Save Product"
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
