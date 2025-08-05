import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ArrowLeft } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

export default function TermsPage() {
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
            <CardTitle className="text-3xl font-bold text-white text-center">Terms & Conditions</CardTitle>
          </CardHeader>
          <CardContent className="prose prose-invert max-w-none">
            <div className="text-gray-300 space-y-6">
              <section>
                <h2 className="text-xl font-semibold text-white mb-3">1. Acceptance of Terms</h2>
                <p>By registering for the Level 360 workshop, you agree to be bound by these terms and conditions.</p>
              </section>

              <section>
                <h2 className="text-xl font-semibold text-white mb-3">2. Workshop Details</h2>
                <p>
                  The "Skill to Agency Blueprint" workshop is conducted every Sunday at 10:30 AM. The workshop duration
                  is approximately 2 hours.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-semibold text-white mb-3">3. Payment Terms</h2>
                <p>Payment must be completed before the workshop date. All prices are inclusive of applicable taxes.</p>
              </section>

              <section>
                <h2 className="text-xl font-semibold text-white mb-3">4. Attendance Policy</h2>
                <p>
                  Workshops are conducted live and are not recorded. Attendance is mandatory to receive the completion
                  certificate.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-semibold text-white mb-3">5. Certification</h2>
                <p>Certificates are issued only upon successful completion of the entire workshop session.</p>
              </section>

              <section>
                <h2 className="text-xl font-semibold text-white mb-3">6. Contact Information</h2>
                <p>For any queries, contact us at Level360offical@gmail.com  or call +91 8341126169.</p>
              </section>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
