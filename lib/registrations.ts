import fs from "fs"
import path from "path"

export interface Registration {
  id: string
  full_name: string
  email: string
  mobile: string
  country_code: string
  age_range: string
  college: string
  amount_paid: number
  payment_status: string
  workshop_date: string
  created_at: string
}

const DATA_FILE = path.join(process.cwd(), "data", "registrations.json")

function ensureDataDirectory() {
  const dataDir = path.dirname(DATA_FILE)
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true })
  }

  if (!fs.existsSync(DATA_FILE)) {
    fs.writeFileSync(DATA_FILE, "[]", "utf8")
  }
}

export function getRegistrations(): Registration[] {
  try {
    ensureDataDirectory()
    const data = fs.readFileSync(DATA_FILE, "utf8")
    return JSON.parse(data)
  } catch (error) {
    console.error("Error reading registrations:", error)
    return []
  }
}

export function addRegistration(registration: Omit<Registration, "id" | "created_at">): Registration {
  try {
    ensureDataDirectory()
    const registrations = getRegistrations()
    const newRegistration: Registration = {
      ...registration,
      id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
      created_at: new Date().toISOString(),
    }

    registrations.push(newRegistration)
    fs.writeFileSync(DATA_FILE, JSON.stringify(registrations, null, 2))
    return newRegistration
  } catch (error) {
    console.error("Error adding registration:", error)
    throw error
  }
}

export function deleteRegistration(id: string): boolean {
  try {
    ensureDataDirectory()
    const registrations = getRegistrations()
    const filteredRegistrations = registrations.filter((reg) => reg.id !== id)

    if (filteredRegistrations.length === registrations.length) {
      return false
    }

    fs.writeFileSync(DATA_FILE, JSON.stringify(filteredRegistrations, null, 2))
    return true
  } catch (error) {
    console.error("Error deleting registration:", error)
    return false
  }
}

export function getRegistrationStats() {
  const registrations = getRegistrations()
  const completedPayments = registrations.filter((reg) => reg.payment_status === "completed")

  return {
    totalRegistrations: registrations.length,
    successfulPayments: completedPayments.length,
    totalRevenue: completedPayments.reduce((sum, reg) => sum + reg.amount_paid, 0),
  }
}
