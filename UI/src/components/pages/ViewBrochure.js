"use client"

import { useMemo, useState, useEffect } from "react"
import multiDownload from 'multi-download'
import { saveAs } from 'file-saver'
import download from 'downloadjs'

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
  Zap,
  TrendingUp,
  ExternalLink,
  Tag,
  Download,
  FileText,
  File,
} from "lucide-react"
import toast, { Toaster } from "react-hot-toast"
import axios from "axios"
import { useNavigate, useSearchParams } from "react-router-dom"
import config from "../../services/config"

function Chip({ children, className = "" }) {
  return (
    <span
      className={`inline-flex items-center rounded-full border border-gray-200 bg-white px-2.5 py-1 text-xs font-medium text-gray-700 shadow-sm ${className}`}
    >
      {children}
    </span>
  )
}

function SectionHeader({ icon: Icon, title }) {
  return (
    <div className="mb-3 flex items-center gap-3">
      <div className="grid h-8 w-8 place-items-center rounded-full bg-blue-100 text-blue-600">
        <Icon className="h-4 w-4" />
      </div>
      <h3 className="text-lg font-medium text-gray-900">{title}</h3>
      <div className="ml-2 h-px flex-1 bg-gray-200" />
    </div>
  )
}

function Modal({ open, onClose, title, children }) {
  useEffect(() => {
    function onKey(e) {
      if (e.key === "Escape") onClose()
    }
    if (open) window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [open, onClose])

  if (!open) return null
  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-black/40 p-4" role="dialog" aria-modal="true">
      <div className="w-full max-w-md rounded-2xl bg-white shadow-lg ring-1 ring-black/5">
        <div className="flex items-center justify-between px-5 pb-3 pt-4">
          <div className="flex items-center gap-2">
            <div className="grid h-8 w-8 place-items-center rounded-full bg-blue-100 text-blue-600">
              <Mail className="h-4 w-4" />
            </div>
            <h4 className="text-sm font-semibold text-gray-900">{title}</h4>
          </div>
          <button
            onClick={onClose}
            aria-label="Close"
            className="rounded-full p-1 text-gray-500 transition hover:bg-gray-100 hover:text-gray-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-green-500/30"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        <div className="px-5 pb-5">{children}</div>
      </div>
    </div>
  )
}

export default function ViewBrochure() {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const brochureId = searchParams.get("brocher")

  const [brochureData, setBrochureData] = useState(null)
  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [current, setCurrent] = useState(0)
  const [showShare, setShowShare] = useState(false)
  const [fromEmail, setFromEmail] = useState("")
  const [toEmail, setToEmail] = useState("")
  const [subject, setSubject] = useState("")
  const [message, setMessage] = useState("")
  const [userRole, setUserRole] = useState(null) // Step 1: Added state for user role

  const userId = localStorage.getItem("user_id")
  const userEmail = localStorage.getItem("user_email") || "you@company.com"

  useEffect(() => {
    // Step 2: Retrieve and set user role from localStorage
    const userRoleFromStorage = localStorage.getItem("RoleName")
    setUserRole(userRoleFromStorage)
    fetchCategories()
  }, [])

  useEffect(() => {
    if (!brochureId) {
      setError("No brochure ID provided")
      setLoading(false)
      return
    }
    fetchBrochure()
  }, [brochureId])

  const fetchCategories = async () => {
    try {
      const response = await axios.get(`${config.API_URL}MasterController/GetAllCategories`, {
        headers: { Accept: "*/*" },
      })
      if (response.data.success) {
        setCategories(response.data.data)
      }
    } catch (err) {
      console.error(err)
    }
  }

const handleViewAllLogs = () => {
  if (!formattedShares || formattedShares.length === 0) {
    toast.error("No share logs available for this brochure.")
  } else {
    navigate(`/viewsharelogdetails?brocherid=${brochureId}`)
  }
}



  const handleEdit = () => {
    navigate(`/createBrochure?brocher=${brochureId}`, { state: { brochureData } })
  }

  const handleDelete = async () => {
    try {
      const response = await axios.post(
        `${config.API_URL}Controller/DeleteBrochureById?id=${brochureId}&UserId=${userId}`,
        {},
        {
          headers: { Accept: "*/*" },
        }
      )

      if (response.data.success) {
        toast.success(response.data.message || "Brochure deleted successfully")
        setTimeout(() => {
          navigate("/dashboard")
        }, 1500)
      } else {
        toast.error(response.data.message || "Failed to delete brochure")
      }
    } catch (err) {
      console.error(err)
      toast.error("An error occurred while deleting the brochure")
    }
  }
  const fetchBrochure = async () => {
    setLoading(true)
    try {
      const response = await axios.get(`${config.API_URL}Controller/GetBrochureById?Id=${brochureId}`, {
        headers: { Accept: "*/*" },
      })
      if (response.data.success) {
        setBrochureData(response.data.data)
        setFromEmail(userEmail)
        setSubject(`Check out: ${response.data.data.brochureTitle}`)
      } else {
        setError(response.data.message || "Failed to fetch brochure")
      }
    } catch (err) {
      console.error(err)
      setError("Failed to fetch brochure details")
    } finally {
      setLoading(false)
    }
  }

  const handleShare = async () => {
    const email = toEmail.trim()
    if (!email || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
      toast.error("Please enter a valid recipient email")
      return
    }
    try {
      const payload = {
        brochureId: parseInt(brochureId),
        from: fromEmail,
        to: email,
        subject,
        message: message || "",
        sharedBy: userId,
        createdBy: userId,
        modifiedBy: userId,
      }
      const response = await axios.post(`${config.API_URL}Controller/ShareBrochure`, payload, {
        headers: {
          Accept: "*/*",
          "Content-Type": "application/json",
        },
      })
      if (response.data.success) {
        toast.success("Share link sent successfully")
        setShowShare(false)
        setToEmail("")
        setMessage("")
        setSubject(`Check out: ${brochureData.brochureTitle}`)
        fetchBrochure()
      } else {
        toast.error(response.data.message || "Failed to share brochure")
      }
    } catch (err) {
      console.error(err)
      toast.error("Failed to send share")
    }
  }

  // Helper function to get file extension
  const getFileExtension = (url) => {
    if (!url) return ""
    const match = url.match(/\.([a-zA-Z0-9]+)(?:[?#]|$)/i)
    return match ? match[1].toLowerCase() : ""
  }

  // Helper function to check if file is an image
  const isImageFile = (url) => {
    const ext = getFileExtension(url)
    return config._validImageFileExtensions?.includes(ext) || ["jpeg", "jpg", "png", "gif", "webp"].includes(ext)
  }

  // Helper function to check if file is a PDF
  const isPdfFile = (url) => {
    const ext = getFileExtension(url)
    return ext === "pdf"
  }

  // Helper function to check if file is a document
  const isDocumentFile = (url) => {
    const ext = getFileExtension(url)
    return ["doc", "docx", "ppt", "pptx", "xls", "xlsx"].includes(ext)
  }

  // Helper function to get Google Docs Viewer URL
  const getGoogleDocsViewerUrl = (url) => {
    return `https://docs.google.com/viewer?url=${encodeURIComponent(url)}&embedded=true`
  }

  // Derived values
  const shares = useMemo(() => {
    if (!brochureData || !brochureData.recentShares) return []
    return brochureData.recentShares.map(s => ({
      id: s.id.toString(),
      recipient: s.to,
      at: s.createdOn,
      status: s.status,
    }))
  }, [brochureData])

  const formattedShares = useMemo(() => {
    return shares.map((s) => {
      const d = new Date(s.at)
      const date = d.toLocaleDateString(undefined, {
        year: "numeric",
        month: "short",
        day: "2-digit",
      })
      const time = d.toLocaleTimeString(undefined, { hour: "2-digit", minute: "2-digit" })
      return { ...s, date, time }
    })
  }, [shares])

  const { brochureTitle, shortDescription, aboutTheProduct, technologies, category, link, documents = [], badge, imgageDbPath } = brochureData || {}

  const title = brochureTitle || ""
  const subtitle = shortDescription || ""
  const about = aboutTheProduct || ""
  const techList = technologies ? technologies.split(",").map(t => t.trim()).filter(Boolean) : []
  const featureList = brochureData?.keyFeatures
    ? brochureData.keyFeatures.split(',').map(f => f.trim()).filter(Boolean)
    : []

  const benefitList = brochureData?.benefits
    ? brochureData.benefits.split(',').map(b => b.trim()).filter(Boolean)
    : []


  // Process documents to get proper URLs
  const processedDocuments = useMemo(() => {
    if (!documents || documents.length === 0) return []

    return documents.map((doc) => {
      let fileUrl = doc.documentURL

      // If URL doesn't start with http/https, prepend the attachment base URL
      if (fileUrl && !fileUrl.startsWith("http")) {
        fileUrl = `${config.Attachment}${fileUrl}`
      }

      return {
        ...doc,
        url: fileUrl,
        extension: getFileExtension(fileUrl),
        isImage: isImageFile(fileUrl),
        isPdf: isPdfFile(fileUrl),
        isDocument: isDocumentFile(fileUrl),
      }
    })
  }, [documents])

  const images = processedDocuments.map(d => d.url)
  const currentDocument = processedDocuments[current] || {}

  const slidesUrl = link || ""
  const isExternalIframe = Boolean(slidesUrl)

  const categoryName = useMemo(() => {
    if (!category || !categories.length) return category || ""
    const cat = categories.find(c => c.id === parseInt(category))
    return cat ? cat.name : category
  }, [category, categories])

  const next = () => setCurrent((i) => (i + 1) % images.length)
  const prev = () => setCurrent((i) => (i - 1 + images.length) % images.length)

  const handleCopy = async () => {
    try {
      const shareLink = `${window.location.origin}/viewbrochure?brocher=${brochureId}`
      await navigator.clipboard.writeText(shareLink)
      toast.success("Link copied to clipboard")
    } catch {
      toast.error("Failed to copy link")
    }
  }

  const handleDownload = () => {
    if (currentDocument.url) {
      const fileName = currentDocument.url.split('/').pop() || 'downloaded-file'
      saveAs(currentDocument.url, fileName)
    }
  }

  if (loading) {
    return (
      <div className="flex min-h-screen w-full items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="mx-auto h-12 w-12 animate-spin rounded-full border-4 border-blue-500 border-t-transparent"></div>
          <p className="mt-4 text-sm text-gray-600">Loading brochure...</p>
        </div>
      </div>
    )
  }

  if (error || !brochureData) {
    return (
      <div className="flex min-h-screen w-full items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-red-100">
            <X className="h-8 w-8 text-red-600" />
          </div>
          <h2 className="text-xl font-semibold text-gray-900">Error Loading Brochure</h2>
          <p className="mt-2 text-sm text-gray-600">{error}</p>
          <button
            onClick={() => navigate("/dashboard")}
            className="mt-4 inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-blue-700"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Dashboard
          </button>
        </div>
      </div>
    )
  }

  return (
    <main className="w-full bg-gray-50">
      <Toaster position="top-right" />
      <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8">
        {/* Navigation and Action Buttons */}
        <div className="mb-4 flex flex-col items-start justify-between gap-3 sm:mb-6 sm:flex-row sm:items-center">
          <div className="flex items-center">
            <button
              onClick={() => navigate("/dashboard")}
              className="inline-flex items-center gap-2 rounded-lg px-3 py-1.5 text-sm font-medium text-gray-700 transition hover:bg-gray-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-green-500/30"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Dashboard
            </button>
          </div>

          <div className="flex w-full items-center gap-2 sm:w-auto">
            <button
              type="button"
              className="inline-flex items-center gap-2 rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 shadow-sm transition hover:bg-gray-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-green-500/30"
              onClick={handleViewAllLogs}
            >
              <History className="h-4 w-4" />
              View Logs
            </button>

            {/* Step 3: Conditional rendering for Edit Brochure button */}
            {userRole === "Admin" && (
              <button
                type="button"
                className="inline-flex items-center gap-2 rounded-lg bg-blue-500 px-4 py-2 text-sm font-medium text-white shadow-sm transition hover:bg-blue-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-green-blue/30"
                onClick={handleEdit}
              >
                <Plus className="h-4 w-4" />
                Edit Brochure
              </button>
            )}
            {userRole === "Admin" && (
              <button
                type="button"
                className="inline-flex items-center gap-2 rounded-lg bg-red-500 px-4 py-2 text-sm font-medium text-white shadow-sm transition hover:bg-red-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500/30"
                onClick={handleDelete}
              >
                <Plus className="h-4 w-4" />
                Delete Brochure
              </button>
            )}
          </div>
        </div>

        {/* Title Section */}
        <div className="mb-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
            <div className="min-w-0 flex-1">
              <h1 className="text-base font-medium text-gray-900 sm:text-[18px]">
                {title}
              </h1>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <Chip className="inline-flex items-center rounded-md bg-green-50 px-3 py-1 text-xs font-medium text-green-700">
                <Tag className="mr-1.5 h-3.5 w-3.5" />
                {categoryName}
              </Chip>
              {/* {badge && (
                <Chip className="inline-flex items-center rounded-md bg-yellow-50 px-3 py-1 text-xs font-medium text-yellow-700">
                  {badge}
                </Chip>
              )} */}
            </div>
          </div>

          {/* Progress/Divider Bar */}
          <div className="mt-3 h-1 w-full rounded-full bg-gradient-to-r from-blue-500 via-blue-400 to-blue-300" />

          {/* Subtitle */}
          <p className="mb-10 mt-6 text-sm text-gray-600 sm:text-base">{subtitle}</p>
        </div>

        {/* Viewer - Enhanced with PDF, DOC, PPT Support */}
        <div className="mb-8 overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-gray-100">
          <div className="relative">
            {/* Main Viewer Area */}
            <div className="aspect-video w-full bg-gray-100">
              {isExternalIframe ? (
                // External iframe (Google Slides, etc.)
                <iframe
                  src={slidesUrl}
                  title="Brochure Viewer"
                  className="h-full w-full"
                  allow="autoplay; fullscreen"
                />
              ) : currentDocument.isImage ? (
                // Image files
                <img
                  src={currentDocument.url || "/placeholder.svg"}
                  alt={`Slide ${current + 1}`}
                  className="h-full w-full object-contain"
                />
              ) : currentDocument.isPdf ? (
                // PDF files - native browser viewer
                <iframe
                  src={`${currentDocument.url}#toolbar=1&navpanes=1&scrollbar=1`}
                  title={`PDF Document ${current + 1}`}
                  className="h-full w-full"
                  type="application/pdf"
                />
              ) : currentDocument.isDocument ? (
                // Office documents (DOC, PPT, etc.) - Google Docs Viewer
                <iframe
                  src={getGoogleDocsViewerUrl(currentDocument.url)}
                  title={`Document ${current + 1}`}
                  className="h-full w-full"
                />
              ) : (
                // Fallback for unsupported file types
                <div className="flex h-full w-full flex-col items-center justify-center gap-4 p-8">
                  <div className="rounded-full bg-gray-200 p-6">
                    <File className="h-12 w-12 text-gray-400" />
                  </div>
                  <div className="text-center">
                    <p className="text-sm font-medium text-gray-900">
                      Preview not available for this file type
                    </p>
                    <p className="mt-1 text-xs text-gray-500">
                      {currentDocument.extension?.toUpperCase()} files
                    </p>
                  </div>
                  <button
                    onClick={handleDownload}
                    className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-blue-700"
                  >
                    <Download className="h-4 w-4" />
                    Download File
                  </button>
                </div>
              )}
            </div>

            {/* Navigation Controls */}
            {!isExternalIframe && images.length > 1 && (
              <div className="absolute bottom-4 left-4 flex items-center gap-2">
                <button
                  onClick={prev}
                  className="grid h-9 w-9 place-items-center rounded-full bg-white/95 text-gray-700 shadow-lg ring-1 ring-gray-900/10 backdrop-blur-sm transition hover:bg-white"
                  aria-label="Previous slide"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <span className="inline-flex items-center rounded-full bg-white/95 px-3 py-1.5 text-xs font-medium text-gray-700 shadow-lg ring-1 ring-gray-900/10 backdrop-blur-sm">
                  {current + 1} / {images.length}
                </span>
                <button
                  onClick={next}
                  className="grid h-9 w-9 place-items-center rounded-full bg-white/95 text-gray-700 shadow-lg ring-1 ring-gray-900/10 backdrop-blur-sm transition hover:bg-white"
                  aria-label="Next slide"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>
            )}

            {/* File Type & Download Button */}
            <div className="absolute bottom-4 right-4 flex items-center gap-2">
              {!isExternalIframe && currentDocument.url && (
                <button
                  onClick={handleDownload}
                  className="inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1.5 text-xs font-medium text-gray-700 shadow-lg ring-1 ring-gray-900/10 backdrop-blur-sm transition hover:bg-white"
                  title="Download file"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">Download</span>
                </button>
              )}

              <div className="inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1.5 text-xs font-medium text-gray-700 shadow-lg ring-1 ring-gray-900/10 backdrop-blur-sm">
                {isExternalIframe ? (
                  <>
                    <ExternalLink className="h-3.5 w-3.5" />
                    <span>External Link</span>
                  </>
                ) : currentDocument.isPdf ? (
                  <>
                    <FileText className="h-3.5 w-3.5" />
                    <span>PDF</span>
                  </>
                ) : currentDocument.isDocument ? (
                  <>
                    <FileText className="h-3.5 w-3.5" />
                    <span>{currentDocument.extension?.toUpperCase()}</span>
                  </>
                ) : currentDocument.isImage ? (
                  <>
                    <ExternalLink className="h-3.5 w-3.5" />
                    <span>Image</span>
                  </>
                ) : (
                  <>
                    <File className="h-3.5 w-3.5" />
                    <span>File</span>
                  </>
                )}
              </div>
            </div>
          </div>

          {/* File Information Section */}
          {!isExternalIframe && processedDocuments.length > 0 && (
            <div className="border-t border-gray-100 px-5 py-4">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h4 className="text-sm font-semibold text-gray-900">Current File</h4>
                  <p className="mt-1 text-xs text-gray-600">
                    {currentDocument.extension?.toUpperCase()} •
                    {currentDocument.isImage && " Image File"}
                    {currentDocument.isPdf && " PDF Document"}
                    {currentDocument.isDocument && " Office Document"}
                  </p>
                </div>

                <div>
                  <h4 className="mb-2 text-sm font-semibold text-gray-900">Supported Formats</h4>
                  <div className="flex flex-wrap gap-1.5">
                    {config._validFileExtensions?.map((ext) => (
                      <span
                        key={ext}
                        className="rounded-md bg-blue-50 px-2 py-0.5 text-xs font-medium text-blue-700 ring-1 ring-blue-200"
                      >
                        .{ext}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* About */}
        <section className="mb-10">
          <SectionHeader icon={BookText} title="About This Solution" />
          <div className="relative rounded-2xl bg-white p-5 text-sm leading-relaxed text-gray-700 shadow-sm ring-1 ring-gray-100">
            {about}
          </div>
        </section>

        {/* Technologies */}
        {techList.length > 0 && (
          <section className="mb-10">
            <SectionHeader icon={Cog} title="Technologies Used" />
            <div className="flex flex-wrap gap-2">
              {techList.map((t) => (
                <Chip key={t}>{t}</Chip>
              ))}
            </div>
          </section>
        )}

        {/* Key Features */}
        {featureList.length > 0 && (
          <section className="mb-10">
            <SectionHeader icon={Zap} title="Key Features" />
            <div className="relative rounded-2xl bg-white p-5 text-sm leading-relaxed text-gray-700 shadow-sm ring-1 ring-gray-100">
              <p>{featureList.join(', ')}</p>
            </div>
          </section>
        )}



        {/* Benefits */}
        {benefitList.length > 0 && (
          <section className="mb-10">
            <SectionHeader icon={TrendingUp} title="Benefits" />
            <div className="relative rounded-2xl bg-white p-5 text-sm leading-relaxed text-gray-700 shadow-sm ring-1 ring-gray-100">
              <p>{benefitList.join(', ')}</p>
            </div>
          </section>
        )}



        {/* Share */}
        <section className="mb-10">
          <SectionHeader icon={Share2} title="Share This Brochure" />
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => setShowShare(true)}
              className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-5 py-2.5 text-sm font-medium text-white shadow-sm transition hover:bg-blue-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/30"
            >
              <Share2 className="h-4 w-4" />
              Share Brochure
            </button>
            {/* <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-2 rounded-full border border-gray-300 bg-white px-5 py-2.5 text-sm font-medium text-gray-700 shadow-sm transition hover:bg-gray-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-gray-400/30"
            >
              <Copy className="h-4 w-4" />
              Copy Link
            </button> */}
          </div>
        </section>

        {/* Recent Shares */}
        <section className="mb-16">
          <div className="mb-3 flex items-center justify-between">
            <SectionHeader icon={History} title="Recent Shares" />
            <button
              type="button"
              onClick={handleViewAllLogs}
              className="inline-flex items-center gap-2 rounded-full border border-gray-200 bg-white px-3.5 py-2 text-xs font-medium text-gray-700 shadow-sm transition hover:bg-gray-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-green-500/30"
            >
              <History className="h-4 w-4" />
              View All Logs
            </button>
          </div>

          <div className="space-y-4">
            {formattedShares.length > 0 ? (
              formattedShares.map((s) => (
                <div
                  key={s.id}
                  className="flex flex-col gap-3 rounded-2xl bg-white p-4 shadow-sm ring-1 ring-gray-100 sm:flex-row sm:items-start sm:justify-between"
                >
                  <div className="min-w-0 flex-1">
                    <h4 className="text-sm font-semibold text-gray-900">{title}</h4>
                    <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-gray-600">
                      <span className="inline-flex items-center gap-1">
                        <Mail className="h-3.5 w-3.5 flex-shrink-0" />
                        <span className="truncate">{s.recipient}</span>
                      </span>
                      <span className="hidden sm:inline" aria-hidden>•</span>
                      <span className="inline-flex items-center gap-1">
                        <History className="h-3.5 w-3.5 flex-shrink-0" />
                        {s.date}
                      </span>
                      <span aria-hidden>•</span>
                      <span>{s.time}</span>
                    </div>
                  </div>
                  <span
                    className={`inline-flex items-center gap-1 self-start rounded-full px-2.5 py-1 text-xs font-medium ring-1 ${s.status === "Delivered"
                      ? "bg-green-50 text-green-700 ring-green-200"
                      : "bg-red-50 text-red-700 ring-red-200"
                      }`}
                  >
                    <BadgeCheck className="h-3.5 w-3.5" />
                    {s.status}
                  </span>
                </div>
              ))
            ) : (
              <div className="rounded-2xl bg-white p-8 text-center shadow-sm ring-1 ring-gray-100">
                <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-gray-100">
                  <Share2 className="h-6 w-6 text-gray-400" />
                </div>
                <p className="text-sm font-medium text-gray-900">No shares yet</p>
                <p className="mt-1 text-xs text-gray-500">Share this brochure to see activity here</p>
              </div>
            )}
          </div>
        </section>
      </div>

      {/* Share modal */}
      <Modal open={showShare} onClose={() => setShowShare(false)} title="Share Brochure">
        <p className="mb-4 text-sm text-gray-600">
          Share <span className="font-medium text-gray-900">"{title}"</span> with your contacts
        </p>

        <div className="grid gap-3">
          <div>
            <label className="mb-1 block text-xs font-medium text-gray-700">From (Your Email)</label>
            <input
              type="email"
              value={fromEmail}
              onChange={(e) => setFromEmail(e.target.value)}
              className="w-full rounded-xl border border-gray-200 bg-gray-50 px-3 py-2 text-sm text-gray-700 placeholder:text-gray-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
              placeholder="you@company.com"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-gray-700">
              To (Recipient Email) <span className="text-red-500">*</span>
            </label>
            <input
              type="email"
              value={toEmail}
              onChange={(e) => setToEmail(e.target.value)}
              className="w-full rounded-xl border border-gray-200 bg-white px-3 py-2 text-sm text-gray-700 placeholder:text-gray-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
              placeholder="recipient@example.com"
              required
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-gray-700">Subject</label>
            <input
              type="text"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              className="w-full rounded-xl border border-gray-200 bg-white px-3 py-2 text-sm text-gray-700 placeholder:text-gray-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
              placeholder={`Check out: ${title}`}
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-gray-700">Message (Optional)</label>
            <textarea
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="w-full rounded-xl border border-gray-200 bg-white px-3 py-2 text-sm text-gray-700 placeholder:text-gray-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
              placeholder="Add a personal note..."
            />
          </div>
        </div>

        <div className="mt-5 flex items-center justify-end gap-2">
          <button
            type="button"
            onClick={() => setShowShare(false)}
            className="inline-flex items-center gap-2 rounded-full border border-gray-200 bg-white px-4 py-2 text-sm font-medium text-gray-700 shadow-sm transition hover:bg-gray-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-green-500/30"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleShare}
            className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-4 py-2 text-sm font-medium text-white shadow-sm transition hover:bg-blue-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/30"
          >
            <Send className="h-4 w-4" />
            Send Share Link
          </button>
        </div>
      </Modal>
    </main>
  )
}