"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { CheckCircle, ArrowLeft, Users, Calendar } from "lucide-react"
import Link from "next/link"
import { useRouter, useSearchParams } from "next/navigation"

export default function PaymentSuccessPage() {
  const [showSuccess, setShowSuccess] = useState(false)
  const [userData, setUserData] = useState<any>(null)
  const [registering, setRegistering] = useState(false)
  const router = useRouter()
  const searchParams = useSearchParams()

  useEffect(() => {
    // Get user data from localStorage
    const storedUserData = localStorage.getItem("registrationData")
    if (storedUserData) {
      const parsedData = JSON.parse(storedUserData)
      setUserData(parsedData)

      // Register the user in the database
      registerUser(parsedData)
    }

    // Show success animation after a short delay
    const timer = setTimeout(() => {
      setShowSuccess(true)
    }, 500)

    return () => clearTimeout(timer)
  }, [])

  const registerUser = async (data: any) => {
    setRegistering(true)
    try {
      const response = await fetch("/api/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...data,
          amount_paid: 17.76,
          payment_status: "completed",
        }),
      })

      const result = await response.json()

      if (response.ok) {
        console.log("User registered successfully:", result)
        // Clear the stored data after successful registration
        localStorage.removeItem("registrationData")
      } else {
        console.error("Registration failed:", result.error)
      }
    } catch (error) {
      console.error("Registration error:", error)
    } finally {
      setRegistering(false)
    }
  }

  const getNextWorkshopDate = () => {
    const today = new Date()
    const nextSunday = new Date(today)
    const daysUntilSunday = (7 - today.getDay()) % 7
    nextSunday.setDate(today.getDate() + (daysUntilSunday || 7))

    return nextSunday.toLocaleDateString("en-IN", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    })
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 flex items-center justify-center p-4">
      <Card className="w-full max-w-2xl bg-white/10 backdrop-blur-sm border-white/20">
        <CardContent className="p-8 text-center">
          {/* Success Animation */}
          <div className="mb-8">
            <div
              className={`w-24 h-24 mx-auto mb-6 rounded-full bg-green-500 flex items-center justify-center transform transition-all duration-1000 ${
                showSuccess ? "scale-100 opacity-100" : "scale-0 opacity-0"
              }`}
            >
              <CheckCircle className="w-12 h-12 text-white" />
            </div>
          </div>

          {/* Success Message */}
          <div className="mb-8">
            <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">🎉 Registration Successful!</h1>
            {userData && <p className="text-xl text-green-300 mb-2">Congratulations, {userData.full_name}!</p>}
            <p className="text-lg text-gray-300 mb-6">You've successfully registered for the Level 360 Workshop!</p>
          </div>

          {/* Workshop Details */}
          <div className="bg-white/10 rounded-lg p-6 mb-8">
            <h2 className="text-2xl font-bold text-white mb-4 flex items-center justify-center gap-2">
              <Calendar className="w-6 h-6" />
              Workshop Details
            </h2>
            <div className="space-y-3 text-left">
              <div className="flex justify-between items-center">
                <span className="text-gray-300">Workshop:</span>
                <span className="text-white font-semibold">Skill to Agency Blueprint</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-300">Date:</span>
                <span className="text-blue-300 font-semibold">{getNextWorkshopDate()}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-300">Time:</span>
                <span className="text-white font-semibold">10:30 AM IST</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-300">Duration:</span>
                <span className="text-white font-semibold">3 Hours</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-300">Amount Paid:</span>
                <span className="text-green-300 font-semibold">₹17.76</span>
              </div>
            </div>
          </div>

          {/* Next Steps */}
          <div className="bg-blue-500/20 border border-blue-500/30 rounded-lg p-6 mb-8">
            <h3 className="text-xl font-bold text-white mb-4 flex items-center justify-center gap-2">
              <Users className="w-5 h-5" />
              What's Next?
            </h3>
            <div className="text-left space-y-2 text-gray-300">
              <p>✅ You'll be added to our WhatsApp group soon</p>
              <p>✅ Zoom link will be shared 1 hour before the workshop</p>
              <p>✅ Join 10 minutes early with a notebook and pen</p>
              <p>✅ Get ready to transform your skills into a business!</p>
            </div>
          </div>

          {/* Contact Information */}
          <div className="bg-orange-500/20 border border-orange-500/30 rounded-lg p-4 mb-8">
            <p className="text-orange-200 text-sm">
              <strong>Need help?</strong> Contact us at{" "}
              <a href="mailto:Level360offical@gmail.com " className="text-orange-300 underline">
                Level360offical@gmail.com 
              </a>{" "}
              or call{" "}
              <a href="tel:+918341126169" className="text-orange-300 underline">
                +91 8341126169
              </a>
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/">
              <Button
                variant="outline"
                className="bg-white/10 border-white/20 text-white hover:bg-white/20 w-full sm:w-auto"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Home
              </Button>
            </Link>
            
          </div>

          {/* Registration Status */}
          {registering && (
            <div className="mt-6 text-center">
              <p className="text-yellow-300 text-sm">Finalizing your registration...</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
