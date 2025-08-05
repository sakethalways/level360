import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ArrowLeft } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

export default function PrivacyPage() {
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
        <Card className="max-w-4xl mx-auto bg-white/10 backdrop-blur-sm border-white/20">
          <CardHeader>
            <CardTitle className="text-3xl font-bold text-white text-center">Privacy Policy</CardTitle>
          </CardHeader>
          <CardContent className="prose prose-invert max-w-none">
            <div className="text-gray-300 space-y-6">
              <section>
                <h2 className="text-xl font-semibold text-white mb-3">1. Information We Collect</h2>
                <p>
                  We collect personal information including your name, email address, mobile number, and age range when
                  you register for our workshops.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-semibold text-white mb-3">2. How We Use Your Information</h2>
                <p>
                  Your information is used to process your registration, send workshop updates via WhatsApp, and issue
                  completion certificates.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-semibold text-white mb-3">3. Data Security</h2>
                <p>
                  We implement appropriate security measures to protect your personal information against unauthorized
                  access, alteration, disclosure, or destruction.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-semibold text-white mb-3">4. Third-Party Services</h2>
                <p>
                  We use secure payment gateways for processing payments. We do not store your credit card information.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-semibold text-white mb-3">5. Communication</h2>
                <p>
                  By providing your WhatsApp number, you consent to receive workshop-related updates and Zoom links.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-semibold text-white mb-3">6. Contact Us</h2>
                <p>For privacy-related queries, contact us at Level360offical@gmail.com or call +91 8341126169.</p>
              </section>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
