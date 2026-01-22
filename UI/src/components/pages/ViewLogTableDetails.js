import { useEffect, useMemo, useState } from "react"
import {
  ArrowLeft,
  History,
  Plus,
  Share2,
  Copy,
  X,
  Mail,
  LinkIcon,
  Send,
  ChevronLeft,
  ChevronRight,
  BadgeCheck,
  BookText,
  Cog,
  ExternalLink,
  Tag,
  Download,
  FileText,
  File,
  Filter,
} from "lucide-react"
import { useSearchParams, useNavigate } from "react-router-dom"
import axios from "axios"
import toast, { Toaster } from "react-hot-toast"
import { Search, Eye, CheckCircle2, Clock, AlertCircle } from "lucide-react"

import config from "../../services/config"

/**
 * ViewShareLogDetails Page
 * - Fetches share logs for a specific brochure ID
 * - Now includes Search + Filter by Sender
 */
export default function ViewShareLogDetails() {
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  const brochureId = searchParams.get("brocherid")

  const [data, setData] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (!brochureId) {
      setError("No brochure ID provided")
      setLoading(false)
      return
    }

    const fetchShareLogs = async () => {
      try {
        const response = await axios.get(`${config.API_URL}Controller/GetSharedBrochureById/${brochureId}`, {
          headers: { Accept: "*/*" },
        })

        if (response.data.success) {
          const mappedData = response.data.data.map((item) => ({
            id: item.id,
            from: item.from,
            to: item.to,
            title: item.brochureTitle,
            sharedOn: item.createdOn,
            status: item.status,
            sharedName: item.sharedName, // Keep original sender name
          }))
          setData(mappedData)
        } else {
          setError(response.data.message || "Failed to fetch share logs")
        }
      } catch (err) {
        console.error(err)
        setError("Failed to fetch share logs")
        toast.error("Failed to fetch share logs")
      } finally {
        setLoading(false)
      }
    }

    fetchShareLogs()
  }, [brochureId])

  const handleView = (row) => {
    navigate(`/viewlogdetails?shareid=${row.id}`)
  }

  if (loading) {
    return (
      <section className="w-full bg-gray-50/70 px-4 md:px-6 lg:px-8 py-6 md:py-8 flex items-center justify-center min-h-[400px]">
        <Toaster position="top-right" />
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-2"></div>
          <p className="text-sm text-gray-500">Loading share logs...</p>
        </div>
      </section>
    )
  }

  if (error) {
    return (
      <section className="w-full bg-gray-50/70 px-4 md:px-6 lg:px-8 py-6 md:py-8">
        <Toaster position="top-right" />
        <div className="text-center py-12">
          <p className="text-sm text-red-600 mb-2">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="text-sm text-blue-600 hover:underline"
          >
            Retry
          </button>
        </div>
      </section>
    )
  }

  return (
    <section className="w-full bg-gray-50/70 px-4 md:px-6 lg:px-8 py-6 md:py-8">
      <div className="flex items-center">
        <button
          onClick={() => navigate("/dashboard")}
          className="inline-flex mb-4 items-center gap-2 rounded-lg px-3 py-1.5 text-sm font-medium text-gray-700 transition hover:bg-gray-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-green-500/30"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Dashboard
        </button>
      </div>
      <Toaster position="top-right" />
      <ViewLogTableDetails
        data={data}
        onView={handleView}
        title="Share Logs"
        subtitle="Track all brochure shares and their delivery status"
        className="compact"
      />
    </section>
  )
}

/**
 * ViewLogTableDetails – Now with Search + Filter by Sender
 */
function ViewLogTableDetails({
  data,
  onView,
  className = "",
  title = "Shared Log",
  subtitle = "Track all brochure shares and their delivery status",
}) {
  const [query, setQuery] = useState("")
  const [selectedSender, setSelectedSender] = useState("") // "" = All
  const [showFilterMenu, setShowFilterMenu] = useState(false)

  // Extract unique sender names
  const senderOptions = useMemo(() => {
    const names = [...new Set(data.map((r) => r.sharedName).filter(Boolean))]
    return names.sort((a, b) => a.localeCompare(b))
  }, [data])

  // Filtered + Searched rows
  const rows = useMemo(() => {
    let filtered = data

    // Apply sender filter
    if (selectedSender) {
      filtered = filtered.filter((r) => r.sharedName === selectedSender)
    }

    // Apply search
    if (query.trim()) {
      const q = query.toLowerCase()
      filtered = filtered.filter((r) =>
        [r.id, r.from, r.to, r.title, r.status, r.sharedName, formatDate(r.sharedOn).date, formatDate(r.sharedOn).time]
          .join(" ")
          .toLowerCase()
          .includes(q)
      )
    }

    return filtered
  }, [data, selectedSender, query])

  const handleViewClick = (row) => {
    if (onView) return onView(row)
    toast.success(`Opening ${row.id}`, { duration: 1400 })
  }

  const isCompact = className.includes("compact")
  

  return (
    <section className={`w-full ${className}`}>
      <header className={`mb-4 ${isCompact ? "md:mb-5" : "md:mb-6"}`}>
        <h1 className={`text-xl ${isCompact ? "" : "md:text-3xl"} font-semibold text-gray-900 tracking-tight`}>
          {title}
        </h1>
        <p className={`mt-1 text-xs ${isCompact ? "" : "md:text-base"} text-gray-500`}>{subtitle}</p>

        {/* Search + Filter Row */}
        <div className={`mt-3 ${isCompact ? "" : "md:mt-5"} flex flex-col sm:flex-row gap-3 max-w-2xl`}>
          {/* Search */}
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by brochure, sender, recipient..."
              className={`w-full rounded-lg bg-white pl-9 pr-3 py-2 text-xs text-gray-700 placeholder:text-gray-400 border border-gray-200 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition ${isCompact ? "py-1.5" : ""}`}
            />
          </div>

          {/* Filter Button + Dropdown */}
          <div className="relative">
            <button
              onClick={() => setShowFilterMenu(!showFilterMenu)}
              className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-medium bg-white border border-gray-200 shadow-sm hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition ${isCompact ? "py-1.5" : ""}`}
            >
              <Filter className="h-3.5 w-3.5" />
              Filter by Sender
              {selectedSender && (
                <span className="ml-1 bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full text-[10px]">
                  {senderOptions.filter((n) => n === selectedSender).length}
                </span>
              )}
            </button>

            {/* Dropdown Menu */}
            {showFilterMenu && (
              <>
                <div
                  className="fixed inset-0 z-40"
                  onClick={() => setShowFilterMenu(false)}
                />
                <div className="absolute right-0 mt-2 w-64 bg-white rounded-lg shadow-lg border border-gray-200 z-50 overflow-hidden">
                  <div className="p-3 border-b border-gray-100">
                    <p className="text-xs font-medium text-gray-700">Filter by Sender</p>
                  </div>
                  <div className="max-h-64 overflow-y-auto">
                    <button
                      onClick={() => {
                        setSelectedSender("")
                        setShowFilterMenu(false)
                      }}
                      className={`w-full text-left px-3 py-2 text-xs hover:bg-gray-50 transition flex items-center justify-between ${
                        selectedSender === "" ? "bg-blue-50 text-blue-700" : "text-gray-700"
                      }`}
                    >
                      <span>All Senders</span>
                      {selectedSender === "" && <CheckCircle2 className="h-3 w-3" />}
                    </button>
                    {senderOptions.map((name) => (
                      <button
                        key={name}
                        onClick={() => {
                          setSelectedSender(name)
                          setShowFilterMenu(false)
                        }}
                        className={`w-full text-left px-3 py-2 text-xs hover:bg-gray-50 transition flex items-center justify-between ${
                          selectedSender === name ? "bg-blue-50 text-blue-700" : "text-gray-700"
                        }`}
                      >
                        <span className="truncate">{name}</span>
                        {selectedSender === name && <CheckCircle2 className="h-3 w-3" />}
                      </button>
                    ))}
                  </div>
                  {selectedSender && (
                    <div className="p-2 border-t border-gray-100 bg-gray-50">
                      <button
                        onClick={() => setSelectedSender("")}
                        className="w-full text-xs text-blue-600 hover:text-blue-700 font-medium text-center"
                      >
                        Clear filter
                      </button>
                    </div>
                  )}
                </div>
              </>
            )}
          </div>
        </div>

        {/* Active Filter Badge */}
        {selectedSender && (
          <div className="mt-2 flex items-center gap-2">
            <span className="text-xs text-gray-600">Filtered by:</span>
            <span className="inline-flex items-center gap-1 bg-blue-100 text-blue-700 px-2.5 py-1 rounded-full text-xs font-medium">
              {selectedSender}
              <X
                className="h-3 w-3 cursor-pointer hover:text-blue-900"
                onClick={() => setSelectedSender("")}
              />
            </span>
          </div>
        )}
      </header>

      {/* Table Card */}
      <div className="rounded-xl border border-gray-200 bg-white shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full table-fixed">
            <thead className={`${isCompact ? "bg-blue-100/60" : "bg-blue-100/80"}`}>
              <tr className="text-left text-xs text-gray-700">
                <Th className={`w-20 ${isCompact ? "px-2 py-2" : "px-4 md:px-5 py-3.5"}`}>Log ID</Th>
                <Th className={`${isCompact ? "min-w-[160px] px-2 py-2" : "min-w-[220px] px-4 md:px-5 py-3.5"}`}>From</Th>
                <Th className={`${isCompact ? "min-w-[160px] px-2 py-2" : "min-w-[220px] px-4 md:px-5 py-3.5"}`}>To</Th>
                <Th className={`${isCompact ? "min-w-[200px] px-2 py-2" : "min-w-[300px] px-4 md:px-5 py-3.5"}`}>Title</Th>
                <Th className={`${isCompact ? "min-w-[120px] px-2 py-2" : "min-w-[180px] px-4 md:px-5 py-3.5"}`}>Shared On</Th>
                <Th className={`w-24 ${isCompact ? "px-2 py-2" : "px-4 md:px-5 py-3.5"}`}>Status</Th>
                <Th className={`w-20 text-right ${isCompact ? "px-2 py-2" : "px-4 md:px-5 py-3.5"}`}>Action</Th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {rows.map((row) => {
                const f = formatDate(row.sharedOn)
                return (
                  <tr key={row.id} className={`text-xs text-gray-700 hover:bg-gray-50/70 transition ${isCompact ? "py-1" : ""}`}>
                    <Td className={`${isCompact ? "px-2 py-2 font-medium text-gray-900" : "px-4 md:px-5 py-4 align-top font-medium text-gray-900"}`}>
                      {row.id}
                    </Td>
                    <Td className={`${isCompact ? "px-2 py-2 truncate" : "px-4 md:px-5 py-4 align-top truncate"}`}>{row.from}</Td>
                    <Td className={`${isCompact ? "px-2 py-2 truncate" : "px-4 md:px-5 py-4 align-top truncate"}`}>{row.to}</Td>
                    <Td className={`${isCompact ? "px-2 py-2 truncate" : "px-4 md:px-5 py-4 align-top truncate"}`}>{row.title}</Td>
                    <Td className={`${isCompact ? "px-2 py-2" : "px-4 md:px-5 py-4 align-top"}`}>
                      <div className="flex flex-col">
                        <span className="text-gray-900 text-xs">{f.date}</span>
                        <span className={`text-gray-500 text-xs ${isCompact ? "" : ""}`}>{f.time}</span>
                      </div>
                    </Td>
                    <Td className={`${isCompact ? "px-2 py-2" : "px-4 md:px-5 py-4 align-top"}`}>
                      <StatusPill status={row.status} />
                    </Td>
                    <Td className={`text-right ${isCompact ? "px-2 py-2" : "px-4 md:px-5 py-4 align-top"}`}>
                      <button
                        type="button"
                        onClick={() => handleViewClick(row)}
                        className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-blue-600 hover:text-blue-700 hover:bg-blue-50 transition focus:outline-none focus:ring-2 focus:ring-blue-400/40 text-xs"
                        aria-label={`View ${row.id}`}
                        title="View"
                      >
                        <Eye className="h-3 w-3" />
                        <span className="font-medium">View</span>
                      </button>
                    </Td>
                  </tr>
                )
              })}
              {rows.length === 0 && (
                <tr>
                  <td colSpan={7} className={`${isCompact ? "py-6" : "py-10"} text-center text-gray-500 text-xs`}>
                    {selectedSender || query
                      ? "No logs match the selected filters. Try adjusting your search or filter."
                      : "No share logs found for this brochure."}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  )
}

/* Subcomponents */
function Th({ children, className = "" }) {
  return (
    <th className={`font-semibold ${className}`} scope="col">
      {children}
    </th>
  )
}

function Td({ children, className = "" }) {
  return <td className={`${className}`}>{children}</td>
}

function StatusPill({ status }) {
  const s = (status || "").toLowerCase()
  const base = "inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-medium ring-1"
  if (s === "delivered") {
    return (
      <span className={`${base} bg-green-50 text-green-700 ring-green-200`}>
        <CheckCircle2 className="h-3 w-3" />
        Delivered
      </span>
    )
  }
  if (s === "pending") {
    return (
      <span className={`${base} bg-amber-50 text-amber-700 ring-amber-200`}>
        <Clock className="h-3 w-3" />
        Pending
      </span>
    )
  }
  if (s === "failed") {
    return (
      <span className={`${base} bg-red-50 text-red-700 ring-red-200`}>
        <AlertCircle className="h-3 w-3" />
        Failed
      </span>
    )
  }
  return <span className={`${base} bg-gray-50 text-gray-600 ring-gray-200`}>{status || "Unknown"}</span>
}

/* Helpers */
function formatDate(isoLike) {
  try {
    const d = new Date(isoLike)
    const date = d.toLocaleDateString(undefined, {
      month: "short",
      day: "numeric",
      year: "numeric",
    })
    const time = d.toLocaleTimeString(undefined, {
      hour: "2-digit",
      minute: "2-digit",
    })
    return { date, time }
  } catch {
    return { date: String(isoLike), time: "" }
  }
}