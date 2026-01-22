"use client"
import { useEffect, useState } from "react"
import { useSearchParams, useNavigate } from "react-router-dom"
import { ArrowLeft, FileText, UserRound, Mail, CalendarDays, CheckCircle2, XCircle } from "lucide-react"
import { Toaster, toast } from "react-hot-toast"
import axios from "axios"

import config from "../../services/config";

/**
 * ViewLogDetailsPage
 * - Fetches share log details for a specific share ID from URL params
 * - Displays in the ViewLogDetails component
 */
export default function ViewLogDetailsPage() {
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  const shareId = searchParams.get("shareid")

  const [log, setLog] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (!shareId) {
      setError("No share ID provided")
      setLoading(false)
      return
    }

    const fetchShareLog = async () => {
      try {
        const response = await axios.get(`${config.API_URL}Controller/GetSharedLogsByshareid/${shareId}`, {
          headers: {
            Accept: "*/*",
          },
        })

        if (response.data.success && response.data.data && response.data.data.length > 0) {
          const item = response.data.data[0]
          const createdOn = new Date(item.createdOn)
          const date = createdOn.toLocaleDateString('en-US', { 
            weekday: 'long', 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
          })
          const time = createdOn.toLocaleTimeString('en-US', { 
            hour: '2-digit', 
            minute: '2-digit', 
            second: '2-digit', 
            hour12: true 
          })

          const mappedLog = {
            id: item.id,
            brochureId: item.brochureId,
            status: item.status,
            brochureTitle: item.brochureTitle,
            senderEmail: item.from,
            recipientEmail: item.to,
            subject: item.subject,
            message: item.message,
            date,
            time,
            timeline: [
              {
                title: "Email Sent",
                meta: `${date} at ${time}`,
              },
              {
                title: item.status === "Failed" ? "Delivery Failed" : "Successfully Delivered",
                meta: item.status === "Failed" ? "Failed to deliver to recipient's inbox" : "Delivered to recipient's inbox",
              },
            ],
          }
          setLog(mappedLog)
        } else {
          setError(response.data.message || "No share log data found")
        }
      } catch (err) {
        console.error(err)
        setError("Failed to fetch share log details")
        toast.error("Failed to fetch share log details")
      } finally {
        setLoading(false)
      }
    }

    fetchShareLog()
  }, [shareId])

  const handleBack = () => {
    navigate(-1)
  }

  const handleViewAll = () => {
    if (log && log.brochureId) {
      navigate(`/viewsharelogdetails?brocherid=${log.brochureId}`)
    } else {
      toast("Unable to navigate to logs")
    }
  }

  if (loading) {
    return (
      <div className="w-full bg-gray-50/70 px-4 md:px-6 lg:px-8 py-6 md:py-8 flex items-center justify-center min-h-[400px]">
        <Toaster position="top-right" />
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-2"></div>
          <p className="text-sm text-gray-500">Loading share log details...</p>
        </div>
      </div>
    )
  }

  if (error || !log) {
    return (
      <div className="w-full bg-gray-50/70 px-4 md:px-6 lg:px-8 py-6 md:py-8">
        <Toaster position="top-right" />
        <div className="text-center py-12">
          <p className="text-sm text-red-600 mb-2">{error || "No data available"}</p>
          <button
            onClick={() => window.location.reload()}
            className="text-sm text-blue-600 hover:underline"
          >
            Retry
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="w-full">
      <Toaster position="top-right" />
      <ViewLogDetails 
        log={log} 
        onBack={handleBack} 
        onViewAll={handleViewAll} 
      />
    </div>
  )
}

/**
 * ViewLogDetails
 * A responsive details screen for a single "Share Log" entry.
 * - Matches the modern, soft UI used in Dashboard/CreateBrochure: white cards, rounded corners, soft shadows, gray text, green success accents.
 * - Uses lucide-react icons and Tailwind CSS utilities.
 * - Bring your own routing; onBack/onViewAll are optional callbacks.
 */
function ViewLogDetails({ log, onBack, onViewAll }) {
  const data = log

  const isDelivered = data.status === "Delivered"

  const handleBackClick = () => {
    if (onBack) return onBack()
    // Optional toast for UX feedback in standalone usage
    toast.success("Returning to logs…")
    // If a router is available in your app, navigate there.
  }

  const handleViewAllClick = () => {
    if (onViewAll) return onViewAll()
    toast("Open full activity logs")
  }

  const Card = ({ children, className = "", role = "region", ariaLabel }) => (
    <section
      role={role}
      aria-label={ariaLabel}
      className={`rounded-2xl border border-slate-200 bg-white p-5 shadow-sm ${className}`}
    >
      {children}
    </section>
  )

  const Label = ({ children }) => <div className="flex items-center gap-2 text-slate-700 font-medium">{children}</div>

  const FieldText = ({ children }) => <p className="mt-3 text-slate-600">{children}</p>

  return (
    <div className="w-full">
      {/* Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        <div className="flex items-center justify-between">
          <button
            type="button"
            onClick={handleBackClick}
            className="inline-flex items-center gap-2 text-slate-600 hover:text-slate-900 transition-colors"
            aria-label="Back to Logs"
          >
            <ArrowLeft className="h-4 w-4" />
            <span className="text-sm">Back to Logs</span>
          </button>

          <span
            className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium ${
              isDelivered
                ? "bg-emerald-50 border-emerald-200 text-emerald-700"
                : "bg-amber-50 border-amber-200 text-amber-700"
            }`}
          >
            {isDelivered ? <CheckCircle2 className="h-3.5 w-3.5 mr-1.5" /> : null}
            {data.status}
          </span>
        </div>

        {/* Title + meta */}
        <div className="mt-6">
          <h1 className="text-2xl md:text-3xl font-semibold text-slate-900">Share Log Details</h1>
          <p className="mt-1 text-sm text-slate-500">{"Log ID -" + data.id || "—"}</p>
        </div>

        {/* 2x2 Info Grid */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-5">
          <Card ariaLabel="Brochure information">
            <Label>
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-indigo-50 text-indigo-600">
                <FileText className="h-4 w-4" />
              </span>
              <span>Brochure Information</span>
            </Label>
            <FieldText>{data.brochureTitle}</FieldText>
          </Card>

          <Card ariaLabel="Sender email">
            <Label>
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-indigo-50 text-indigo-600">
                <UserRound className="h-4 w-4" />
              </span>
              <span>Sender</span>
            </Label>
            <FieldText>{data.senderEmail}</FieldText>
          </Card>

          <Card ariaLabel="Recipient email">
            <Label>
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-indigo-50 text-indigo-600">
                <Mail className="h-4 w-4" />
              </span>
              <span>Recipient</span>
            </Label>
            <FieldText>{data.recipientEmail}</FieldText>
          </Card>

          <Card ariaLabel="Date and time">
            <Label>
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-indigo-50 text-indigo-600">
                <CalendarDays className="h-4 w-4" />
              </span>
              <span>Date &amp; Time</span>
            </Label>
            <div className="mt-3 text-slate-600">
              <p>{data.date}</p>
              <p className="mt-1 text-slate-500">{data.time}</p>
            </div>
          </Card>
        </div>

        {/* Email Content Card */}
        <Card className="mt-6" ariaLabel="Email content">
          <Label>
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-indigo-50 text-indigo-600">
              <Mail className="h-4 w-4" />
            </span>
            <span>Email Content</span>
          </Label>
          <div className="mt-3">
            <p className="font-medium text-slate-800 mb-2">Subject: {data.subject}</p>
            <p className="text-slate-600">{data.message}</p>
          </div>
        </Card>

        {/* Activity Timeline */}
        <Card className="mt-6" ariaLabel="Activity timeline">
          <div className="flex items-center justify-between">
            <h2 className="text-slate-800 font-semibold">Activity Timeline</h2>
            <button
              onClick={handleViewAllClick}
              type="button"
              className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-sm text-slate-700 hover:bg-slate-50 hover:shadow-sm transition"
              aria-label="View all logs"
            >
              <span>View All Logs</span>
            </button>
          </div>

          <ol className="mt-4 space-y-4">
            {(data.timeline || []).map((item, idx) => (
              <li key={idx} className="flex items-start gap-3 rounded-xl border border-slate-100 p-3">
                <span className={`mt-0.5 inline-flex h-6 w-6 items-center justify-center rounded-full ${
                  item.title.includes("Failed") 
                    ? "bg-red-50 text-red-600" 
                    : "bg-emerald-50 text-emerald-600"
                }`}>
                  {item.title.includes("Failed") 
                    ? <XCircle className="h-4 w-4" /> 
                    : <CheckCircle2 className="h-4 w-4" />
                  }
                </span>
                <div>
                  <p className="font-medium text-slate-800">{item.title}</p>
                  {item.meta ? <p className="text-sm text-slate-500 mt-0.5">{item.meta}</p> : null}
                </div>
              </li>
            ))}
          </ol>
        </Card>

        {/* Footer spacing */}
        <div className="h-8" />
      </div>
    </div>
  )
}