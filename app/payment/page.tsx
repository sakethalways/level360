"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Shield, Edit, ArrowLeft } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { useRouter } from "next/navigation"

export default function PaymentPage() {
  const [registrationData, setRegistrationData] = useState<any>(null)
  const router = useRouter()

  const handlePayment = async () => {
    try {
      // Save registration data to registrations.json
      await saveRegistration(registrationData)
      
      // Redirect to Razorpay for payment
      window.location.href = "https://rzp.io/rzp/0KyHIvI"
    } catch (error) {
      console.error("Error saving registration:", error)
      alert("Failed to save registration. Please try again.")
    }
  }

  useEffect(() => {
    const data = localStorage.getItem("registrationData")
    if (data) {
      setRegistrationData(JSON.parse(data))
    } else {
      router.push("/register")
    }
  }, [router])

  const saveRegistration = async (data: any) => {
    try {
      const response = await fetch("/api/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      })

      if (!response.ok) {
        throw new Error("Failed to save registration")
      }
    } catch (error) {
      console.error("Error saving registration:", error)
    }
  }

  if (!registrationData) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 flex items-center justify-center">
        <div className="text-white text-xl">Loading...</div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900">
      {/* Header */}
      <header className="bg-black/20 backdrop-blur-sm border-b border-white/10">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <Image src="/images/logo.png" alt="Level 360" width={40} height={40} className="rounded-lg" />
            <span className="text-white text-xl font-bold">Level 360</span>
          </div>
          <Link href="/register">
            <Button variant="outline" className="border-white/20 text-white hover:bg-white/10 bg-transparent">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back
            </Button>
          </Link>
        </div>
      </header>

      <div className="container mx-auto px-4 py-12">
        <div className="max-w-2xl mx-auto">
          <Card className="bg-white/10 backdrop-blur-sm border-white/20">
            <CardHeader>
              <CardTitle className="text-2xl font-bold text-white text-center">
                Skill to Agency Blueprint Workshop
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Price Breakdown */}
              <div className="bg-white/5 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-white mb-4">Price Breakdown</h3>
                <div className="space-y-2">
                  <div className="flex justify-between text-gray-300">
                    <span>Subtotal:</span>
                    <span>₹15.05</span>
                  </div>
                  <div className="flex justify-between text-green-400">
                    <span>Discount:</span>
                    <span>₹-1499.95</span>
                  </div>
                  <div className="flex justify-between text-gray-300">
                    <span>GST @ 18%:</span>
                    <span>₹2.71</span>
                  </div>
                  <Separator className="bg-white/20" />
                  <div className="flex justify-between text-white font-bold text-lg">
                    <span>Total Payable:</span>
                    <span>₹17.76</span>
                  </div>
                </div>
              </div>

              {/* User Info */}
              <div className="bg-white/5 rounded-lg p-6">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-lg font-semibold text-white">Your Information</h3>
                  <Link href="/register">
                    <Button
                      variant="outline"
                      size="sm"
                      className="border-white/20 text-white hover:bg-white/10 bg-transparent"
                    >
                      <Edit className="w-4 h-4 mr-1" />
                      Change
                    </Button>
                  </Link>
                </div>
                <div className="space-y-2 text-gray-300">
                  <p>
                    <strong>Name:</strong> {registrationData.fullName}
                  </p>
                  <p>
                    <strong>Email:</strong> {registrationData.email}
                  </p>
                  <p>
                    <strong>Mobile:</strong> {registrationData.countryCode} {registrationData.mobile}
                  </p>
                  <p>
                    <strong>College:</strong> {registrationData.college}
                  </p>
                  <p>
                    <strong>Age Range:</strong> {registrationData.ageRange}
                  </p>
                </div>
              </div>

              {/* Payment Button */}
              <Button
                onClick={handlePayment}
                className="w-full bg-gradient-to-r from-green-500 to-blue-500 hover:from-green-600 hover:to-blue-600 text-white font-bold text-lg md:text-xl py-3 md:py-4 rounded-full transform hover:scale-105 transition-all duration-300"
              >
                Pay ₹17.76
              </Button>

              {/* Additional Info */}
              <div className="space-y-4 text-center">
                <p className="text-gray-300">
                  By the end of this workshop, you'll earn a Level 360 participation certificate.
                </p>

                <div className="flex items-center justify-center space-x-2 text-green-400">
                  <Shield className="w-5 h-5" />
                  <span className="text-sm">100% Secure Transaction – We never store your credit card info.</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
