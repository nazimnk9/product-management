"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

interface DeleteConfirmationModalProps {
  isOpen: boolean
  onConfirm: () => void
  onCancel: () => void
  title: string
  description: string
  isLoading?: boolean
}

export function DeleteConfirmationModal({
  isOpen,
  onConfirm,
  onCancel,
  title,
  description,
  isLoading = false,
}: DeleteConfirmationModalProps) {
  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-in fade-in duration-200">
      <Card className="w-full max-w-sm sm:max-w-md shadow-2xl border-border/30 animate-in zoom-in-95 duration-200 bg-card/95">
        <CardHeader className="space-y-2 sm:space-y-3 bg-gradient-to-r from-destructive/10 to-destructive/5 border-b border-destructive/20">
          <CardTitle className="text-xl sm:text-2xl text-balance text-destructive">{title}</CardTitle>
          <CardDescription className="text-sm sm:text-base">{description}</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col sm:flex-row gap-3 sm:gap-4 pt-6">
          <Button
            onClick={onCancel}
            disabled={isLoading}
            className="flex-1 h-10 sm:h-11 text-sm sm:text-base font-semibold bg-gradient-to-r from-gray-400 to-gray-500 text-white hover:from-gray-500 hover:to-gray-600 hover:shadow-lg hover:shadow-gray-400 disabled:opacity-70 disabled:cursor-not-allowed transition-all duration-300 active:scale-95"
          >
            Cancel
          </Button>
          <Button
            onClick={onConfirm}
            disabled={isLoading}
            className="flex-1 h-10 sm:h-11 text-sm sm:text-base font-semibold bg-gradient-to-r from-red-500 to-rose-600 text-white hover:from-red-600 hover:to-rose-700 hover:shadow-lg hover:shadow-red-400 disabled:opacity-70 disabled:cursor-not-allowed transition-all duration-300 active:scale-95"
          >
            {isLoading ? (
              <span className="flex items-center justify-center gap-2">
                <span className="inline-block animate-spin rounded-full h-4 w-4 border-2 border-current border-t-transparent"></span>
                Deleting...
              </span>
            ) : (
              "Delete"
            )}
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}
