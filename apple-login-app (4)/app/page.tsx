"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import { Store } from "lucide-react"

export default function LoginPage() {
  const [shopName, setShopName] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")

  const handleShopLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError("")

    // Simulate authentication
    setTimeout(() => {
      if (shopName.trim()) {
        window.location.href =
          "https://visionogmbh.sharepoint.com/sites/Homepage/Freigegebene%20Dokumente/Forms/AllItems.aspx?id=%2Fsites%2FHomepage%2FFreigegebene%20Dokumente%2FWELCOME&p=true&ga=1"
      } else {
        setError("Please enter your shop name.")
      }
      setIsLoading(false)
    }, 1500)
  }

  return (
    <div
      className="min-h-screen flex flex-col relative"
      style={{
        backgroundImage: "url('/hero-fireworks.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      {/* Dark overlay for better readability */}
      <div className="absolute inset-0 bg-black/40"></div>

      {/* Content with higher z-index */}
      <div className="relative z-10 flex flex-col min-h-screen">
        {/* Company Logo */}
        <div className="flex justify-center pt-8 pb-6">
          <div className="h-12 flex items-center justify-center">
            <img
              src="/visiono-logo-black.png"
              alt="VISIONO Logo"
              className="h-10 w-auto object-contain filter brightness-0 invert"
            />
          </div>
        </div>

        {/* Welcome Text */}
        <div className="text-center mb-8">
          <h1 className="font-heading text-3xl font-bold text-white mb-2">Welcome Back</h1>
          <p className="text-white/90 font-sans">Access the dealer account</p>
        </div>

        <div className="flex-[2] md:flex-1"></div>

        {/* Main Content - positioned in lower half */}
        <div className="flex-1 flex items-center justify-center px-6 pb-16">
          <div className="w-full max-w-md">
            {/* Login Card */}
            <Card className="shadow-2xl border-0 bg-white/95 backdrop-blur-md">
              <CardContent className="p-4 md:p-8">
                {/* Shop Name Login Form */}
                <form onSubmit={handleShopLogin} className="space-y-4 md:space-y-6">
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 md:pl-4 flex items-center pointer-events-none">
                      <Store className="h-4 w-4 md:h-5 md:w-5 text-gray-400" />
                    </div>
                    <Input
                      type="text"
                      placeholder="Enter your shop name"
                      value={shopName}
                      onChange={(e) => setShopName(e.target.value)}
                      className="pl-10 md:pl-12 h-10 md:h-14 rounded-xl border-gray-200 focus:border-violet-500 focus:ring-violet-500 font-sans text-sm md:text-base"
                      required
                    />
                  </div>

                  {error && (
                    <div className="text-red-600 text-sm font-sans text-center bg-red-50 p-2 md:p-3 rounded-lg">
                      {error}
                    </div>
                  )}

                  <Button
                    type="submit"
                    disabled={isLoading || !shopName.trim()}
                    className="w-full h-10 md:h-14 bg-violet-600 hover:bg-violet-700 text-white font-medium rounded-xl transition-all duration-200 hover:scale-[1.02] shadow-lg disabled:opacity-50 disabled:cursor-not-allowed text-sm md:text-base"
                  >
                    {isLoading ? (
                      <div className="w-4 h-4 md:w-5 md:h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    ) : (
                      "Access Portal"
                    )}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
