import { NextResponse } from "next/server"
import { addRegistration } from "@/lib/registrations"

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { fullName, email, mobile, countryCode, ageRange, college } = body

    // Calculate next Sunday for workshop date
    const today = new Date()
    const nextSunday = new Date(today)
    const daysUntilSunday = (7 - today.getDay()) % 7
    if (daysUntilSunday === 0 && today.getDay() === 0) {
      nextSunday.setDate(today.getDate() + 7)
    } else {
      nextSunday.setDate(today.getDate() + (daysUntilSunday || 7))
    }

    const registration = await addRegistration({
      full_name: fullName,
      email: email,
      mobile: mobile,
      country_code: countryCode,
      age_range: ageRange,
      college: college,
      amount_paid: 17.76,
      payment_status: "completed",
      workshop_date: nextSunday.toISOString(),
    })

    return NextResponse.json({ success: true, data: registration })
  } catch (error) {
    console.error("Error saving registration:", error)
    return NextResponse.json({ error: "Failed to save registration" }, { status: 500 })
  }
}
