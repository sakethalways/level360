"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Clock, CheckCircle, TrendingUp, Zap, Target, Award } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import FAQItem from "@/components/FAQItem"

export default function HomePage() {
  const [timeLeft, setTimeLeft] = useState(17 * 60 + 10) // 17 minutes 10 seconds
  const [nextWorkshopDate, setNextWorkshopDate] = useState("")
  const [isToday, setIsToday] = useState(false)

  useEffect(() => {
    // Calculate next Sunday
    const today = new Date()
    const nextSunday = new Date(today)
    const daysUntilSunday = (7 - today.getDay()) % 7
    if (daysUntilSunday === 0 && today.getDay() === 0) {
      setIsToday(true)
      nextSunday.setDate(today.getDate() + 7)
    } else {
      nextSunday.setDate(today.getDate() + (daysUntilSunday || 7))
    }

    setNextWorkshopDate(
      nextSunday.toLocaleDateString("en-IN", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric",
      }),
    )

    // Timer countdown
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

  const getCurrentDate = () => {
    return new Date().toLocaleDateString("en-IN", {
      year: "numeric",
      month: "long",
      day: "numeric",
    })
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
            <Button className="bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white font-semibold px-6 py-2 rounded-full animate-pulse">
              Register Now
            </Button>
          </Link>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-12 text-center">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-2xl sm:text-3xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
            Learn how to use your skill and convert it into a{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-red-400 animate-pulse">
              business very fast
            </span>
          </h1>

          <p className="text-sm sm:text-base md:text-lg lg:text-xl text-gray-300 mb-8 px-2 sm:px-0">
            With evolving technology, you can build your dream business in days, not years.
          </p>

          {/* Benefits */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            {[
              { icon: Zap, text: "Work 10x faster" },
              { icon: TrendingUp, text: "Grow your salary" },
              { icon: Clock, text: "Save your time" },
              { icon: Target, text: "Turn imagination into reality" },
            ].map((benefit, index) => (
              <Card
                key={index}
                className="bg-white/10 backdrop-blur-sm border-white/20 p-4 hover:bg-white/20 transition-all duration-300"
              >
                <CardContent className="p-0 text-center">
                  <benefit.icon className="w-8 h-8 text-orange-400 mx-auto mb-2" />
                  <p className="text-white text-sm font-medium">{benefit.text}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Timer */}
          <div className="bg-red-600 text-white p-4 rounded-lg mb-6 animate-pulse">
            <div className="flex items-center justify-center space-x-2">
              <Clock className="w-5 h-5" />
              <span className="font-bold">Limited Time Offer Ends In: {formatTime(timeLeft)}</span>
            </div>
          </div>

          {/* Certification Badge */}
          <Badge className="bg-gradient-to-r from-green-500 to-blue-500 text-white px-4 py-2 text-lg sm:text-xl mb-6 inline-flex items-center max-w-full truncate">
            <Award className="w-9 h-9 mr-2" />
            Certified by Level 360 – Stand out as a skilled professional!
          </Badge>

          {/* Workshop Date */}
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 mb-8">
            <h3 className="text-xl sm:text-2xl font-bold text-white mb-2">
              {isToday ? "Today's session is going live!" : "Next Workshop:"}
            </h3>
            <p className="text-lg sm:text-xl text-orange-400 font-semibold">{nextWorkshopDate} at 10:30 AM</p>
            {isToday && <p className="text-base sm:text-lg text-gray-300 mt-2">Next session: {nextWorkshopDate}</p>}
          </div>

          {/* Urgency Elements */}
          <div className="space-y-4 mb-8 px-2 sm:px-0">
            <p className="text-xs sm:text-sm md:text-base lg:text-lg text-red-400 font-bold animate-bounce">
              ⚠️ Hurry! Spots are limited – don't miss out! ⚠️
            </p>
            <p className="text-sm sm:text-base md:text-lg lg:text-xl text-yellow-300 font-semibold">
              "Unleash your potential and join the top 1%!"
            </p>
          </div>

          {/* Main CTA */}
          <Link href="/register">
            <Button className="bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white font-bold text-sm sm:text-base md:text-lg lg:text-xl px-6 sm:px-8 md:px-12 py-2 sm:py-3 md:py-4 rounded-full mb-8 animate-pulse transform hover:scale-105 transition-all duration-300 w-full sm:w-auto">
              Become a super working professional now!
            </Button>
          </Link>

          {/* Pricing */}
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 md:p-6 mb-8 px-2 sm:px-4">
            <div className="flex items-center justify-center space-x-2 md:space-x-4 mb-4">
              <span className="text-base sm:text-lg md:text-xl lg:text-2xl text-gray-400 line-through truncate">₹1499</span>
              <span className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-green-400">₹15</span>
            </div>
            <p className="text-xs sm:text-sm md:text-base lg:text-lg text-red-400 font-bold mb-2 animate-pulse">
              REGISTER BEFORE MIDNIGHT OF {getCurrentDate()} to unlock bonuses worth ₹10,500!
            </p>
            <p className="text-xs sm:text-sm md:text-base lg:text-lg text-yellow-300">
              "Accelerate your career at the price of less than a chai ☕!"
            </p>
          </div>
        </div>
      </section>

      {/* Why Join Section */}
      <section className="bg-black/20 backdrop-blur-sm py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-white text-center mb-12">Why Join This Course?</h2>
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            {[
              "Learn to monetize your skills",
              "Build a business with cutting-edge tech",
              "Join a community of ambitious professionals",
            ].map((point, index) => (
              <Card
                key={index}
                className="bg-white/10 backdrop-blur-sm border-white/20 p-6 hover:bg-white/20 transition-all duration-300 transform hover:scale-105"
              >
                <CardContent className="p-0 text-center">
                  <CheckCircle className="w-12 h-12 text-green-400 mx-auto mb-4" />
                  <p className="text-white text-lg font-medium">{point}</p>
                </CardContent>
              </Card>
            ))}
          </div>
          <div className="text-center">
          <Badge className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-4 py-2 text-base sm:text-lg mb-8 inline-block max-w-full truncate">
            Specially Designed for Students and Working Professionals
          </Badge>
          <div>
            <Link href="/register">
              <Button className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-bold text-base sm:text-lg px-6 sm:px-10 py-2 sm:py-4 rounded-full transform hover:scale-105 transition-all duration-300 w-full sm:w-auto">
                Don't delay – Reserve your spot!
              </Button>
            </Link>
          </div>
          </div>
        </div>
      </section>

      {/* Is This For You Section */}
      <section className="py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold text-white mb-8">Is This Workshop for You?</h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Perfect for anyone unsure how to turn skills into income – we'll guide you from imagination to reality.
          </p>
        </div>
      </section>

      {/* Certification Section */}
      <section className="bg-black/20 backdrop-blur-sm py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold text-white mb-8">Get Certified</h2>
          <div className="max-w-2xl mx-auto">
            <Image
              src="/images/certificate.png"
              alt="Level 360 Certificate"
              width={600}
              height={400}
              className="rounded-lg shadow-2xl"
            />
          </div>
        </div>
      </section>

      {/* Mentors Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-white text-center mb-12">Meet Your Mentors</h2>
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <Card className="bg-white/10 backdrop-blur-sm border-white/20 p-6">
              <CardContent className="p-0 text-center">
                <Image
                  src="/images/saketh.jpg"
                  alt="Saketh Muthyapuwar"
                  width={200}
                  height={200}
                  className="rounded-full mx-auto mb-4 object-cover"
                />
                <h3 className="text-2xl font-bold text-white mb-2">Saketh Muthyapuwar</h3>
                <p className="text-orange-400 font-semibold mb-2">AIML Specialist</p>
                <p className="text-gray-300 mb-2">Institute of Aeronautical Engineering</p>
                <p className="text-gray-300 text-sm">
                  Expert in Artificial Intelligence and Machine Learning with 3+ years of industry experience.
                  Specializes in helping students transition from academic knowledge to real-world applications and
                  building profitable AI-driven businesses.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-white/10 backdrop-blur-sm border-white/20 p-6">
              <CardContent className="p-0 text-center">
                <Image
                  src="/images/ashrith.jpg"
                  alt="Ashrith Sai"
                  width={200}
                  height={200}
                  className="rounded-full mx-auto mb-4 object-cover"
                />
                <h3 className="text-2xl font-bold text-white mb-2">Ashrith Sai</h3>
                <p className="text-orange-400 font-semibold mb-2">Mechanical Engineer</p>
                <p className="text-gray-300 mb-2">Institute of Aeronautical Engineering</p>
                <p className="text-gray-300 text-sm">
                  Innovative mechanical engineer turned entrepreneur with expertise in product development and
                  manufacturing automation. Passionate about teaching engineering students how to leverage technology to
                  create scalable business solutions.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="bg-black/20 backdrop-blur-sm py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-white text-center mb-12">Frequently Asked Questions</h2>
          <div className="max-w-3xl mx-auto space-y-6">
            {[
              {
                q: "When is the workshop?",
                a: `Every Sunday at 10:30 AM, next workshop on ${nextWorkshopDate}.`,
              },
              {
                q: "Will this be live?",
                a: "Yes, 100% live!",
              },
              {
                q: "Is it certified?",
                a: "Yes, by Level 360 co-founders Saketh and Ashrith.",
              },
              {
                q: "Will it be recorded?",
                a: "No, attend live to benefit!",
              },
              {
                q: "What should I prepare?",
                a: "Join 10 mins early with a notebook and pen.",
              },
              {
                q: "No email after payment?",
                a: "Contact Level360offical@gmail.com or call +91 8341126169.",
              },
            ].map((faq, index) => (
              <FAQItem key={index} question={faq.q} answer={faq.a} />
            ))}
          </div>
        </div>
      </section>

      {/* Final Persuasion */}
      <section className="py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-5xl font-bold text-red-400 mb-6 animate-pulse px-4">
            iiiSSHHH, STILL not convinced???
          </h2>
          <p className="text-lg md:text-2xl text-white mb-8 max-w-4xl mx-auto px-4">
            You're one click away from transforming your career. Join the live workshop for just ₹15 (less than a
            chocolate) – prices may rise anytime!
          </p>
          <Link href="/register">
            <Button className="bg-gradient-to-r from-red-500 to-orange-500 hover:from-red-600 hover:to-orange-600 text-white font-bold text-lg md:text-2xl px-12 md:px-16 py-4 md:py-6 rounded-full animate-bounce transform hover:scale-110 transition-all duration-300 w-full sm:w-auto max-w-md">
              Reserve your seat now!
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black/40 backdrop-blur-sm border-t border-white/10 py-8">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center space-x-3 mb-4 md:mb-0">
              <Image src="/images/logo.png" alt="Level 360" width={32} height={32} className="rounded" />
              <span className="text-white font-bold">Level 360</span>
            </div>
            <div className="flex space-x-6 text-sm text-gray-400">
              <Link href="/terms" className="hover:text-white">
                Terms & Conditions
              </Link>
              <Link href="/privacy" className="hover:text-white">
                Privacy Policy
              </Link>
              <Link href="/refund" className="hover:text-white">
                Refund Policy
              </Link>
              <Link href="/admin" className="hover:text-white text-xs">
                by Level 360
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
