"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { RefreshCw, LogOut, Users, TrendingUp, Calendar, AlertCircle, Trash2, Download } from "lucide-react"
import Image from "next/image"

interface Registration {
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

export default function AdminDashboard() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [registrations, setRegistrations] = useState<Registration[]>([])
  const [stats, setStats] = useState({
    totalRegistrations: 0,
    successfulPayments: 0,
    totalRevenue: 0,
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  useEffect(() => {
    const authStatus = localStorage.getItem("adminAuth")
    if (authStatus === "true") {
      setIsAuthenticated(true)
      fetchRegistrations()
    }
  }, [])

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    if (email === "admin@1234" && password === "8341126169") {
      setIsAuthenticated(true)
      localStorage.setItem("adminAuth", "true")
      fetchRegistrations()
      setError("")
    } else {
      setError("Invalid credentials")
    }
  }

  const handleLogout = () => {
    setIsAuthenticated(false)
    localStorage.removeItem("adminAuth")
    setEmail("")
    setPassword("")
    setRegistrations([])
    setError("")
  }

  const fetchRegistrations = async () => {
    setLoading(true)
    setError("")
    try {
      const response = await fetch("/api/registrations", {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
      })

      const result = await response.json()

      if (response.ok) {
        setRegistrations(result.data || [])
        setStats(result.stats || { totalRegistrations: 0, successfulPayments: 0, totalRevenue: 0 })
      } else {
        setError(result.error || "Failed to fetch registrations")
        setRegistrations([])
      }
    } catch (err) {
      console.error("Fetch error:", err)
      setError("Network error. Please check your connection.")
      setRegistrations([])
    } finally {
      setLoading(false)
    }
  }

  const handleDeleteRegistration = async (id: string) => {
    if (!confirm("Are you sure you want to delete this registration?")) {
      return
    }

    try {
      const response = await fetch(`/api/registrations/${id}`, {
        method: "DELETE",
      })

      if (response.ok) {
        // Refresh data after successful deletion
        await fetchRegistrations()
      } else {
        setError("Failed to delete registration")
      }
    } catch (err) {
      console.error("Delete error:", err)
      setError("Failed to delete registration")
    }
  }

  const downloadCSV = () => {
    if (registrations.length === 0) {
      alert("No data to download")
      return
    }

    const headers = [
      "Name",
      "Email",
      "Mobile",
      "College",
      "Age Range",
      "Amount Paid",
      "Payment Status",
      "Workshop Date",
      "Registration Date",
    ]

    const csvData = registrations.map((reg) => [
      reg.full_name,
      reg.email,
      `${reg.country_code} ${reg.mobile}`,
      reg.college,
      reg.age_range,
      reg.amount_paid,
      reg.payment_status,
      formatWorkshopDate(reg.workshop_date),
      formatDate(reg.created_at),
    ])

    const csvContent = [headers.join(","), ...csvData.map((row) => row.map((field) => `"${field}"`).join(","))].join(
      "\n",
    )

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" })
    const link = document.createElement("a")
    const url = URL.createObjectURL(blob)
    link.setAttribute("href", url)
    link.setAttribute("download", `level360-registrations-${new Date().toISOString().split("T")[0]}.csv`)
    link.style.visibility = "hidden"
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-IN", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    })
  }

  const formatWorkshopDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-IN", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    })
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 flex items-center justify-center p-4">
        <Card className="w-full max-w-md">
          <CardHeader className="text-center">
            <div className="flex justify-center mb-4">
              <Image src="/images/logo.png" alt="Level 360" width={80} height={80} className="rounded-lg" />
            </div>
            <CardTitle className="text-2xl font-bold">Admin Login</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label htmlFor="email" className="block text-sm font-medium mb-2">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
                  required
                />
              </div>
              <div>
                <label htmlFor="password" className="block text-sm font-medium mb-2">
                  Password
                </label>
                <input
                  type="password"
                  id="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
                  required
                />
              </div>
              {error && (
                <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded text-sm">{error}</div>
              )}
              <Button type="submit" className="w-full">
                Login
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
          <div className="flex items-center gap-4">
            <Image src="/images/logo.png" alt="Level 360" width={60} height={60} className="rounded-lg" />
            <div>
              <h1 className="text-2xl md:text-3xl font-bold text-white">Level 360 Admin</h1>
              <p className="text-purple-200">Workshop Registration Dashboard</p>
            </div>
          </div>
          <div className="flex gap-2">
            <Button
              onClick={downloadCSV}
              disabled={registrations.length === 0}
              variant="outline"
              size="sm"
              className="bg-green-500/20 border-green-500/30 text-green-200 hover:bg-green-500/30"
            >
              <Download className="w-4 h-4 mr-2" />
              Download CSV
            </Button>
            <Button
              onClick={fetchRegistrations}
              disabled={loading}
              variant="outline"
              size="sm"
              className="bg-white/10 border-white/20 text-white hover:bg-white/20"
            >
              <RefreshCw className={`w-4 h-4 mr-2 ${loading ? "animate-spin" : ""}`} />
              Refresh
            </Button>
            <Button
              onClick={handleLogout}
              variant="outline"
              size="sm"
              className="bg-red-500/20 border-red-500/30 text-red-200 hover:bg-red-500/30"
            >
              <LogOut className="w-4 h-4 mr-2" />
              Logout
            </Button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card className="bg-white/10 border-white/20 text-white">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-purple-200 text-sm">Total Registrations</p>
                  <p className="text-3xl font-bold">{stats.totalRegistrations}</p>
                </div>
                <Users className="w-8 h-8 text-purple-300" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white/10 border-white/20 text-white">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-purple-200 text-sm">Successful Payments</p>
                  <p className="text-3xl font-bold">{stats.successfulPayments}</p>
                </div>
                <Calendar className="w-8 h-8 text-green-300" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white/10 border-white/20 text-white">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-purple-200 text-sm">Total Revenue</p>
                  <p className="text-3xl font-bold">₹{stats.totalRevenue.toFixed(2)}</p>
                </div>
                <TrendingUp className="w-8 h-8 text-yellow-300" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Registrations Table */}
        <Card className="bg-white/10 border-white/20">
          <CardHeader>
            <CardTitle className="text-white flex items-center gap-2">
              <Users className="w-5 h-5" />
              Registered Users
            </CardTitle>
          </CardHeader>
          <CardContent>
            {error && (
              <div className="bg-red-500/20 border border-red-500/30 text-red-200 p-4 rounded-lg mb-4 flex items-center gap-2">
                <AlertCircle className="w-5 h-5" />
                {error}
              </div>
            )}

            {loading ? (
              <div className="text-center py-8">
                <RefreshCw className="w-8 h-8 animate-spin mx-auto text-purple-300 mb-4" />
                <p className="text-purple-200">Loading registrations...</p>
              </div>
            ) : registrations.length === 0 ? (
              <div className="text-center py-8">
                <Users className="w-12 h-12 mx-auto text-purple-300 mb-4" />
                <p className="text-purple-200 text-lg">No registrations yet</p>
                <p className="text-purple-300 text-sm">Registrations will appear here after successful payments</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow className="border-white/20">
                      <TableHead className="text-purple-200">Name</TableHead>
                      <TableHead className="text-purple-200">Email</TableHead>
                      <TableHead className="text-purple-200">Mobile</TableHead>
                      <TableHead className="text-purple-200">College</TableHead>
                      <TableHead className="text-purple-200">Age</TableHead>
                      <TableHead className="text-purple-200">Amount</TableHead>
                      <TableHead className="text-purple-200">Status</TableHead>
                      <TableHead className="text-purple-200">Workshop Date</TableHead>
                      <TableHead className="text-purple-200">Registered</TableHead>
                      <TableHead className="text-purple-200">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {registrations.map((registration) => (
                      <TableRow key={registration.id} className="border-white/10">
                        <TableCell className="text-white font-medium">{registration.full_name}</TableCell>
                        <TableCell className="text-purple-200">{registration.email}</TableCell>
                        <TableCell className="text-purple-200">
                          {registration.country_code} {registration.mobile}
                        </TableCell>
                        <TableCell className="text-purple-200">{registration.college}</TableCell>
                        <TableCell className="text-purple-200">{registration.age_range}</TableCell>
                        <TableCell className="text-green-300 font-medium">₹{registration.amount_paid}</TableCell>
                        <TableCell>
                          <Badge
                            variant={registration.payment_status === "completed" ? "default" : "secondary"}
                            className={
                              registration.payment_status === "completed"
                                ? "bg-green-500/20 text-green-300 border-green-500/30"
                                : "bg-yellow-500/20 text-yellow-300 border-yellow-500/30"
                            }
                          >
                            {registration.payment_status}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-blue-300 font-medium">
                          {formatWorkshopDate(registration.workshop_date)}
                        </TableCell>
                        <TableCell className="text-purple-200 text-sm">{formatDate(registration.created_at)}</TableCell>
                        <TableCell>
                          <Button
                            onClick={() => handleDeleteRegistration(registration.id)}
                            variant="outline"
                            size="sm"
                            className="bg-red-500/20 border-red-500/30 text-red-200 hover:bg-red-500/30"
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
