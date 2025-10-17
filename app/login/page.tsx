"use client"

import type React from "react"
import { useState } from "react"
import { useDispatch, useSelector } from "react-redux"
import { useRouter } from "next/navigation"
import { loginUser } from "@/lib/slices/authSlice"
import type { AppDispatch, RootState } from "@/lib/store"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default function LoginPage() {
  const [email, setEmail] = useState("")
  const [emailError, setEmailError] = useState("")
  const dispatch = useDispatch<AppDispatch>()
  const router = useRouter()
  const { loading, error } = useSelector((state: RootState) => state.auth)

  const validateEmail = (value: string) => {
    if (!value) {
      setEmailError("Email is required")
      return false
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      setEmailError("Please enter a valid email")
      return false
    }
    setEmailError("")
    return true
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!validateEmail(email)) return

    const result = await dispatch(loginUser(email))
    if (result.meta.requestStatus === "fulfilled") {
      router.push("/products")
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center gradient-subtle px-4 py-8 sm:px-6 lg:px-8 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent/10 rounded-full blur-3xl translate-x-1/2 translate-y-1/2"></div>

      <div className="w-full max-w-sm sm:max-w-md relative z-10">
        <Card className="shadow-2xl border-border/30 backdrop-blur-sm bg-card/95">
          <CardHeader className="space-y-2 sm:space-y-3 bg-gradient-to-r from-primary/5 to-accent/5 border-b border-border/20">
            <div className="space-y-1">
              <CardTitle className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                Welcome Back
              </CardTitle>
              <CardDescription className="text-sm sm:text-base">Sign in to manage your products</CardDescription>
            </div>
          </CardHeader>
          <CardContent className="pt-6 sm:pt-8">
            <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
              <div className="space-y-2">
                <label htmlFor="email" className="text-sm font-semibold text-foreground">
                  Email Address
                </label>
                <Input
                  id="email"
                  type="email"
                  placeholder="your@email.com"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value)
                    if (emailError) validateEmail(e.target.value)
                  }}
                  onBlur={() => validateEmail(email)}
                  disabled={loading}
                  className="h-11 sm:h-12 text-base border-2 border-primary/30 focus:border-primary focus:ring-primary/20 transition-all"
                />
                {emailError && <p className="text-xs sm:text-sm text-destructive font-medium">{emailError}</p>}
              </div>

              {error && (
                <div className="text-xs sm:text-sm text-destructive bg-destructive/10 border border-destructive/20 p-3 rounded-lg font-medium">
                  {error}
                </div>
              )}

              <Button
                type="submit"
                className="w-full h-11 sm:h-12 text-base font-semibold bg-gradient-to-r from-blue-600 to-cyan-600 text-white hover:from-blue-700 hover:to-cyan-700 hover:shadow-lg hover:shadow-blue-400 disabled:opacity-70 disabled:cursor-not-allowed transition-all duration-300 active:scale-95"
                disabled={loading}
              >
                {loading ? (
                  <span className="flex items-center gap-2">
                    <span className="inline-block animate-spin rounded-full h-4 w-4 border-2 border-current border-t-transparent"></span>
                    Signing in...
                  </span>
                ) : (
                  "Sign In"
                )}
              </Button>
            </form>
          </CardContent>
        </Card>

        <p className="text-center text-xs sm:text-sm text-muted-foreground mt-6">
          Use the email from your job application to sign in
        </p>
      </div>
    </div>
  )
}
