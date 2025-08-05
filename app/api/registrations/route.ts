import { NextResponse } from "next/server"
import { getRegistrations, getRegistrationStats } from "@/lib/registrations"

export async function GET() {
  try {
    const registrations = getRegistrations()
    const stats = getRegistrationStats()

    return NextResponse.json({
      data: registrations,
      stats: stats,
    })
  } catch (error) {
    console.error("Error fetching registrations:", error)
    return NextResponse.json({ error: "Failed to fetch registrations" }, { status: 500 })
  }
}
