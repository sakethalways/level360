import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ArrowLeft } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

export default function RefundPage() {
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
            <CardTitle className="text-3xl font-bold text-white text-center">Refund Policy</CardTitle>
          </CardHeader>
          <CardContent className="prose prose-invert max-w-none">
            <div className="text-gray-300 space-y-6">
              <section>
                <h2 className="text-xl font-semibold text-white mb-3">1. Refund Eligibility</h2>
                <p>
                  Refunds are available up to 24 hours before the scheduled workshop date. No refunds will be processed
                  after this period.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-semibold text-white mb-3">2. Refund Process</h2>
                <p>
                  To request a refund, contact us at Level360offical@gmail.com  with your registration details. Refunds will be
                  processed within 5-7 business days.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-semibold text-white mb-3">3. Non-Refundable Situations</h2>
                <p>No refunds will be provided for:</p>
                <ul className="list-disc list-inside ml-4 space-y-1">
                  <li>Failure to attend the workshop</li>
                  <li>Technical issues on the participant's end</li>
                  <li>Requests made after the workshop has started</li>
                </ul>
              </section>

              <section>
                <h2 className="text-xl font-semibold text-white mb-3">4. Workshop Cancellation</h2>
                <p>
                  In the rare event that we cancel a workshop, full refunds will be provided automatically within 3-5
                  business days.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-semibold text-white mb-3">5. Processing Fees</h2>
                <p>Payment gateway charges are non-refundable and will be deducted from the refund amount.</p>
              </section>

              <section>
                <h2 className="text-xl font-semibold text-white mb-3">6. Contact for Refunds</h2>
                <p>
                  For refund requests, email us at Level360offical@gmail.com  or call +91 8341126169 with your payment details.
                </p>
              </section>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
