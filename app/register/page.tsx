"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {Clock, ArrowLeft } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { useRouter } from "next/navigation"

export default function RegisterPage() {
  const [timeLeft, setTimeLeft] = useState(17 * 60 + 10)
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    mobile: "",
    countryCode: "+91",
    ageRange: "",
    college: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const router = useRouter()

   useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0))
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`
  }
  

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }))
  }

  const handleSelectChange = (name: string, value: string) => {
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!formData.fullName || !formData.email || !formData.mobile || !formData.ageRange || !formData.college) {
      alert("Please fill in all fields")
      return
    }

    // Store registration data in localStorage
    localStorage.setItem("registrationData", JSON.stringify(formData))
    router.push("/payment")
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
          <Link href="/">
            <Button variant="outline" className="border-white/20 text-white hover:bg-white/10 bg-transparent">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back
            </Button>
          </Link>
        </div>
      </header>

      <div className="container mx-auto px-4 py-12">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-8">
            <h1 className="text-2xl md:text-4xl lg:text-5xl font-bold text-white mb-4 px-4">
              CONGRATS! YOU ARE JUST ONE STEP AWAY FROM{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-red-400">
                MASTERING YOUR SKILL
              </span>
            </h1>
            <p className="text-lg md:text-xl text-gray-300 px-4">Anyone from any field can attend this workshop.</p>
          </div>

          {/* Pricing Display */}
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 md:p-6 mb-6 text-center">
            <div className="flex items-center justify-center space-x-2 md:space-x-4 mb-2">
              <span className="text-gray-400 text-xl md:text-2xl line-through">₹1499</span>
              <span className="text-2xl md:text-4xl font-bold text-green-400">Pay ₹15 + GST</span>
            </div>
          </div>

          {/* Timer */}
          <div className="bg-red-600 text-white p-4 rounded-lg mb-8 animate-pulse">
            <div className="flex items-center justify-center space-x-2">
              <Clock className="w-5 h-5" />
              <span className="font-bold">Offer Ends In: {formatTime(timeLeft)}</span>
            </div>
          </div>
          <Card className="bg-white/10 backdrop-blur-sm border-white/20">
            <CardHeader>
              <CardTitle className="text-2xl font-bold text-white text-center">
                Register for Level 360 Workshop
              </CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <Label htmlFor="fullName" className="text-white">
                    Full Name *
                  </Label>
                  <Input
                    id="fullName"
                    name="fullName"
                    type="text"
                    required
                    value={formData.fullName}
                    onChange={handleInputChange}
                    className="bg-white/10 border-white/20 text-white placeholder:text-gray-400"
                    placeholder="Enter your full name"
                  />
                </div>

                <div>
                  <Label htmlFor="email" className="text-white">
                    Email Address *
                  </Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={handleInputChange}
                    className="bg-white/10 border-white/20 text-white placeholder:text-gray-400"
                    placeholder="Enter your email address"
                  />
                </div>

                <div>
                  <Label htmlFor="college" className="text-white">
                    College/University Name/Company name *
                  </Label>
                  <Input
                    id="college"
                    name="college"
                    type="text"
                    required
                    value={formData.college}
                    onChange={handleInputChange}
                    className="bg-white/10 border-white/20 text-white placeholder:text-gray-400"
                    placeholder="Enter your college or university name"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <Label htmlFor="countryCode" className="text-white">
                      Country Code
                    </Label>
                    <Select
                      value={formData.countryCode}
                      onValueChange={(value) => handleSelectChange("countryCode", value)}
                    >
                      <SelectTrigger className="bg-white/10 border-white/20 text-white">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="+91">+91 (India)</SelectItem>
                        <SelectItem value="+1">+1 (US/Canada)</SelectItem>
                        <SelectItem value="+44">+44 (UK)</SelectItem>
                        <SelectItem value="+61">+61 (Australia)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="md:col-span-2">
                    <Label htmlFor="mobile" className="text-white">
                      Mobile Number *
                    </Label>
                    <Input
                      id="mobile"
                      name="mobile"
                      type="tel"
                      required
                      value={formData.mobile}
                      onChange={handleInputChange}
                      className="bg-white/10 border-white/20 text-white placeholder:text-gray-400"
                      placeholder="Enter your mobile number"
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="ageRange" className="text-white">
                    Age Range *
                  </Label>
                  <Select value={formData.ageRange} onValueChange={(value) => handleSelectChange("ageRange", value)}>
                    <SelectTrigger className="bg-white/10 border-white/20 text-white">
                      <SelectValue placeholder="Select your age range" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="18-22">18-22 years</SelectItem>
                      <SelectItem value="23-27">23-27 years</SelectItem>
                      <SelectItem value="28-32">28-32 years</SelectItem>
                      <SelectItem value="33-37">33-37 years</SelectItem>
                      <SelectItem value="38+">38+ years</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white font-bold text-lg py-3 rounded-full transform hover:scale-105 transition-all duration-300"
                >
                  {isSubmitting ? "Processing..." : "Continue to Payment"}
                </Button>
              </form>
              <div className="mt-6 text-center">
                <p className="text-xs text-gray-400">
                  By proceeding, you agree to our{" "}
                  <Link href="/terms" className="text-blue-400 hover:underline">
                    Terms
                  </Link>
                  ,{" "}
                  <Link href="/privacy" className="text-blue-400 hover:underline">
                    Privacy
                  </Link>{" "}
                  &{" "}
                  <Link href="/refund" className="text-blue-400 hover:underline">
                    Refund Policy
                  </Link>
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
