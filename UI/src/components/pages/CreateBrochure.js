"use client"

import { useCallback, useEffect, useMemo, useRef, useState } from "react"
import toast, { Toaster } from "react-hot-toast"
import axios from "axios"
import { ArrowLeft, FileText, Plus, UploadCloud, Link2, ImagesIcon, X, Check } from "lucide-react"
import { useNavigate, useSearchParams } from "react-router-dom"
import config from "../../services/config";

const badges = ["New", "Popular", "Updated", "Beta", "Internal"]

const cardColors = [
  { name: "Blue", value: "#CFE4FF" },
  { name: "Green", value: "#E4F3E6" },
  { name: "Yellow", value: "#FFF1BF" },
  { name: "Lavender", value: "#E7E2FF" },
  { name: "Pink", value: "#FFE1E9" },
  { name: "Peach", value: "#FFEDDA" },
]

const suggestionclickTechnologies = [
  "React",
  "Angular",
  "Vue.js",
  "Node.js",
  "Python",
  "Java",
  "Power BI",
  "Tableau",
  "SAP",
  "Azure",
  "AWS",
  "Google Cloud",
  "Cisco",
  "Fortinet",
  "VMware",
  "Docker",
  "Kubernetes",
  "SQL Server",
  "MongoDB",
  "PostgreSQL",
  "Firebase",
  "D3.js",
  "TensorFlow",
  "Terraform",
  "Ansible",
  ".NET",
]

function Chip({ children, onRemove }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-gray-200 bg-white px-3 py-1.5 text-xs font-medium text-gray-700 shadow-sm">
      {children}
      {onRemove && (
        <button
          type="button"
          onClick={onRemove}
          aria-label="Remove"
          className="rounded-full p-0.5 text-gray-400 hover:bg-gray-100 hover:text-gray-600"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      )}
    </span>
  )
}

export default function CreateBrochure() {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  
  // Get brochure ID from URL query parameter
  const brochureId = searchParams.get("brocher")
  const isEditMode = brochureId && brochureId !== "0"

  // Left column
  const [title, setTitle] = useState("")
  const [subtitle, setSubtitle] = useState("")
  const [about, setAbout] = useState("")
  const [categories, setCategories] = useState([])
  const [selectedCategoryId, setSelectedCategoryId] = useState("")

  // Category creation states
  const [showCategoryInput, setShowCategoryInput] = useState(false)
  const [newCategoryName, setNewCategoryName] = useState("")
  const [isCreatingCategory, setIsCreatingCategory] = useState(false)

  // Source
  const [sourceType, setSourceType] = useState("slides") // "slides" | "images"
  const [slidesUrl, setSlidesUrl] = useState("")
  const [pageImages, setPageImages] = useState([])
  const [existingDocuments, setExistingDocuments] = useState([]) // Store existing documents for edit mode

  // Right column
  const [featureInput, setFeatureInput] = useState("")
  const [features, setFeatures] = useState([])
  const [benefitInput, setBenefitInput] = useState("");
  const [benefits, setBenefits] = useState([]);
  const [techInput, setTechInput] = useState("")
  const [technologies, setTechnologies] = useState([])
  const [heroImage, setHeroImage] = useState(null) // Upload Image / Illustration
  const [existingHeroImage, setExistingHeroImage] = useState(null) // Store existing image URL
  const [cardColor, setCardColor] = useState(cardColors[0].value)
  const [badge, setBadge] = useState("")
  const [isLoaderActive, setIsLoaderActive] = useState(false)
  const [isLoadingBrochure, setIsLoadingBrochure] = useState(false)

  // Refs for hidden inputs
  const heroInputRef = useRef(null)
  const pagesInputRef = useRef(null)

  const validFileExtensions = config._validFileExtensions || ["doc", "docx", "pdf", "jpeg", "jpg", "png", "ppt", "pptx"]
  const getFileExtension = (fileName) => fileName.split('.').pop().toLowerCase()

  // Fetch categories on mount
  useEffect(() => {
    fetchCategories()
  }, [])

  // Fetch brochure data if in edit mode
  useEffect(() => {
    if (isEditMode) {
      fetchBrochureData(brochureId)
    }
  }, [isEditMode, brochureId])

  const fetchCategories = async () => {
    try {
      const response = await axios.get(`${config.API_URL}MasterController/GetAllCategories`, {
        headers: {
          Accept: "*/*",
        },
      })

      if (response.data.success) {
        setCategories(response.data.data)
        if (response.data.data.length > 0 && !selectedCategoryId && !isEditMode) {
          setSelectedCategoryId(response.data.data[0].id.toString())
        }
      }
    } catch (err) {
      console.error(err)
      toast.error("Failed to fetch categories")
    }
  }

  const fetchBrochureData = async (id) => {
    setIsLoadingBrochure(true)
    try {
      const response = await axios.get(
        `${config.API_URL}Controller/GetBrochureById?Id=${id}`,
        {
          headers: {
            Accept: "*/*",
          },
        }
      )

      if (response.data.success && response.data.data) {
        const data = response.data.data

        // Map response data to state
        setTitle(data.brochureTitle || "")
        setSubtitle(data.shortDescription || "")
        setAbout(data.aboutTheProduct || "")
        
        // Parse comma-separated features
        if (data.keyFeatures) {
          setFeatures(data.keyFeatures.split(',').map(f => f.trim()).filter(f => f))
        }
        
        if (data.benefits) {
          setBenefits(data.benefits.split(',').map(b => b.trim()).filter(b => b))
        }

        // Parse comma-separated technologies
        if (data.technologies) {
          setTechnologies(data.technologies.split(',').map(t => t.trim()).filter(t => t))
        }
        
        // Set category
        setSelectedCategoryId(data.category ? data.category.toString() : "")
        
        // Set badge
        setBadge(data.badge || "")
        
        // Determine source type and set appropriate data
        if (data.link) {
          setSourceType("slides")
          setSlidesUrl(data.link)
        } else if (data.documents && data.documents.length > 0) {
          setSourceType("images")
          setExistingDocuments(data.documents)
        }
        
        // Set existing hero image
        if (data.imgageDbPath) {
          setExistingHeroImage(data.imgageDbPath)
        }

        toast.success("Brochure data loaded successfully")
      } else {
        toast.error("No brochure found with this ID")
        navigate("/dashboard")
      }
    } catch (err) {
      console.error(err)
      toast.error("Failed to fetch brochure data")
      navigate("/dashboard")
    } finally {
      setIsLoadingBrochure(false)
    }
  }

  // Category Functions
  const handleCategoryChange = (e) => {
    const value = e.target.value
    if (value === "create_new") {
      setShowCategoryInput(true)
      setSelectedCategoryId("")
    } else {
      setShowCategoryInput(false)
      setSelectedCategoryId(value)
    }
  }

  const handleCreateCategory = async () => {
    const categoryName = newCategoryName.trim()
    if (!categoryName) {
      toast.error("Please enter a category name")
      return
    }

    // Check if category already exists
    const existingCategory = categories.find(
      (c) => c.name.toLowerCase() === categoryName.toLowerCase()
    )

    if (existingCategory) {
      toast.error("Category already exists")
      return
    }

    const userId = localStorage.getItem("user_id")
    if (!userId) {
      toast.error("User not authenticated")
      return
    }

    setIsCreatingCategory(true)
    try {
      const payload = {
        id: 0,
        name: categoryName,
        isActive: true,
        createdBy: userId,
        createdOn: new Date().toISOString(),
        modifiedBy: null,
        modifiedOn: new Date().toISOString()
      }

      const response = await axios.post(
        `${config.API_URL}MasterController/CreateCategoryMaster`,
        payload,
        {
          headers: {
            Accept: "*/*",
            "Content-Type": "application/json",
          },
        }
      )

      if (response.data.success) {
        toast.success("Category created successfully")
        // Add new category to the list
        setCategories((prev) => [...prev, response.data.data])
        // Auto-select the newly created category
        setSelectedCategoryId(response.data.data.id.toString())
        // Hide the input and reset
        setShowCategoryInput(false)
        setNewCategoryName("")
      } else {
        toast.error(response.data.message || "Failed to create category")
      }
    } catch (err) {
      console.error(err)
      toast.error("Oops! Something went wrong. Please try again later.")
    } finally {
      setIsCreatingCategory(false)
    }
  }

  const handleCancelCreateCategory = () => {
    setShowCategoryInput(false)
    setNewCategoryName("")
    // Select first category if available
    if (categories.length > 0) {
      setSelectedCategoryId(categories[0].id.toString())
    }
  }

  // Feature Functions
  const addFeature = () => {
    const f = featureInput.trim()
    if (!f) return
    setFeatures((prev) => [...prev, f])
    setFeatureInput("")
  }

  const handleFeatureKeyDown = (e) => {
    if (e.key === "Enter") {
      e.preventDefault()
      addFeature()
    }
  }

  const removeFeature = (idx) => {
    setFeatures((prev) => prev.filter((_, i) => i !== idx))
  }

  // Technology Functions
  const addTechnology = () => {
    const t = techInput.trim()
    if (!t) return
    setTechnologies((prev) => (prev.includes(t) ? prev : [...prev, t]))
    setTechInput("")
  }

  const handleTechKeyDown = (e) => {
    if (e.key === "Enter") {
      e.preventDefault()
      addTechnology()
    }
  }

  const addSuggestedTechnology = (techName) => {
    setTechnologies((prev) => (prev.includes(techName) ? prev : [...prev, techName]))
  }

  const removeTechnology = (t) => {
    setTechnologies((prev) => prev.filter((x) => x !== t))
  }

  // File Upload Functions
  const onDropHero = useCallback((e) => {
    e.preventDefault()
    const file = e.dataTransfer.files?.[0]
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        toast.error("Max file size is 5MB")
        return
      }
      setHeroImage(file)
    }
  }, [])

  const onDropPages = useCallback((e) => {
    e.preventDefault()
    const files = Array.from(e.dataTransfer.files || [])
    const oversized = files.find((f) => f.size > 5 * 1024 * 1024)
    if (oversized) {
      toast.error("Each file must be under 5MB")
      return
    }

    const invalidFiles = files.filter((f) => !validFileExtensions.includes(getFileExtension(f.name)))
    if (invalidFiles.length > 0) {
      toast.error("Invalid file types. Allowed: " + validFileExtensions.join(", "))
      return
    }

    setPageImages((prev) => [...prev, ...files])
  }, [validFileExtensions])

  const handlePageFiles = (files) => {
    const oversized = files.find((f) => f.size > 5 * 1024 * 1024)
    if (oversized) {
      toast.error("Each file must be under 5MB")
      return
    }

    const invalidFiles = files.filter((f) => !validFileExtensions.includes(getFileExtension(f.name)))
    if (invalidFiles.length > 0) {
      toast.error("Invalid file types. Allowed: " + validFileExtensions.join(", "))
      return
    }

    setPageImages((prev) => [...prev, ...files])
  }

  const removePageImage = (idx) => {
    setPageImages((prev) => prev.filter((_, i) => i !== idx))
  }

  const removeExistingDocument = (idx) => {
    setExistingDocuments((prev) => prev.filter((_, i) => i !== idx))
  }

  // Form Functions
  const resetForm = () => {
    setTitle("")
    setSubtitle("")
    setAbout("")
    setSelectedCategoryId(categories[0]?.id?.toString() || "")
    setShowCategoryInput(false)
    setNewCategoryName("")
    setSourceType("slides")
    setSlidesUrl("")
    setPageImages([])
    setExistingDocuments([])
    setFeatures([])
    setHeroImage(null)
    setExistingHeroImage(null)
    setCardColor(cardColors[0].value)
    setBadge("")
    setTechInput("")
    setFeatureInput("")
    setTechnologies([])
  }

  const validate = () => {
    if (!title.trim()) return "Please enter a brochure title."
    if (!subtitle.trim()) return "Please enter a short description."
    if (!about.trim()) return "Please provide details about the product."
    if (!selectedCategoryId) return "Please select a category."
    if (sourceType === "slides" && !slidesUrl.trim()) return "Please paste the Google Slides URL."
    if (sourceType === "images" && pageImages.length === 0 && existingDocuments.length === 0) 
      return "Please upload at least one brochure document."
    if (features.length === 0) return "Please add at least one feature."
    if (benefits.length === 0) return "Please add at least one benefits."
    if (technologies.length === 0) return "Please add at least one technology."
    return null
  }

  const makeApiCall = async (isActive) => {
    const userId = localStorage.getItem("user_id")
    if (!userId) {
      toast.error("User not authenticated")
      return
    }

    // Build params based on create or edit mode
    const params = new URLSearchParams({
      BrochureTitle: title.trim(),
      KeyFeatures: features.join(","),
      Benefits: benefits.join(","),
      ShortDescription: subtitle.trim(),
      Technologies: technologies.join(","),
      AboutTheProduct: about.trim(),
      Category: selectedCategoryId,
      Badge: badge,
      IsActive: isActive.toString(),
    })

    // Add appropriate user ID
    if (isEditMode) {
      params.append("ModifiedBy", userId)
      params.append("Id", brochureId)
      params.append("CreatedBy", userId) // Required by API
    } else {
      params.append("CreatedBy", userId)
    }

    if (sourceType === "slides" && slidesUrl.trim()) {
      params.append("Link", slidesUrl.trim())
    }

    // Choose endpoint based on mode
    const endpoint = isEditMode 
      ? `Controller/UpdateBrochureById?id=${brochureId}`
      : `Controller/CreateBrochure`
    
    const url = `${config.API_URL}${endpoint}${isEditMode ? '&' : '?'}${params.toString()}`

    const formData = new FormData()
    
    // Add hero image if new one is uploaded
    if (heroImage) {
      formData.append("Image", heroImage)
    }

    // Add page attachments if in images mode
    if (sourceType === "images") {
      pageImages.forEach((file) => {
        formData.append("Attachments", file)
      })
    }

    try {
      const response = isEditMode
        ? await axios.put(url, formData, {
            headers: {
              Accept: "*/*",
              "Content-Type": "multipart/form-data",
            },
          })
        : await axios.post(url, formData, {
            headers: {
              Accept: "*/*",
              "Content-Type": "multipart/form-data",
            },
          })

      if (response.data.success) {
        toast.success(
          isEditMode
            ? "Brochure updated successfully"
            : isActive
            ? "Brochure saved & published"
            : "Draft saved"
        )
        if (isActive || isEditMode) {
          resetForm()
          navigate("/dashboard")
        }
      } else {
        toast.error(response.data.message || `Failed to ${isEditMode ? 'update' : 'save'} brochure`)
      }
    } catch (err) {
      console.error(err)
      toast.error("Oops! Something went wrong. Please try again later.")
    }
  }

  const handleDraft = async () => {
    setIsLoaderActive(true)
    await makeApiCall(false)
    setIsLoaderActive(false)
  }

  const handlePublish = async (e) => {
    e?.preventDefault()
    const err = validate()
    if (err) {
      toast.error(err)
      return
    }

    setIsLoaderActive(true)
    await makeApiCall(true)
    setIsLoaderActive(false)
  }

  const heroPreview = useMemo(() => {
    if (heroImage) {
      try {
        return URL.createObjectURL(heroImage)
      } catch {
        return null
      }
    }
    return existingHeroImage
  }, [heroImage, existingHeroImage])

  // Show loading state while fetching brochure data
  if (isLoadingBrochure) {
    return (
      <main className="w-full bg-gray-50">
        <Toaster position="top-right" />
        <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8">
          <div className="flex items-center justify-center py-20">
            <div className="text-center">
              <div className="inline-block h-12 w-12 animate-spin rounded-full border-4 border-solid border-blue-600 border-r-transparent"></div>
              <p className="mt-4 text-sm text-gray-600">Loading brochure data...</p>
            </div>
          </div>
        </div>
      </main>
    )
  }

  return (
    <main className="w-full bg-gray-50">
      <Toaster position="top-right" />
      <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8">
        {/* Top navigation */}
        <div className="mb-6">
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="inline-flex items-center gap-2 text-sm font-medium text-gray-600 hover:text-gray-800"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Dashboard
          </button>
        </div>

        {/* Header */}
        <header className="mb-5 flex items-start gap-3">
          <div className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-blue-500/20 text-blue-600">
            <FileText className="h-5 w-5" />
          </div>
          <div>
            <h1 className="text-2xl font-medium text-gray-900">
              {isEditMode ? "Edit Brochure" : "Create / Upload Brochure"}
            </h1>
            <p className="mt-4 mb-3 text-sm text-gray-600">
              {isEditMode 
                ? "Update the brochure details below" 
                : "Add a new brochure with all necessary details to display in the brochure list"
              }
            </p>
          </div>
        </header>

        {/* Form card */}
        <form onSubmit={handlePublish} className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:p-6">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {/* Left column */}
            <div className="flex flex-col gap-5">
              {/* Brochure Title */}
              <div>
                <label className="mb-1 block text-sm font-medium text-gray-800">
                  Brochure Title <span className="text-red-500">*</span>
                </label>
                <input
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g., Finance & Business Intelligence Solutions"
                  className="w-full rounded-full border border-gray-200 bg-gray-50 px-4 py-2.5 text-sm text-gray-800 placeholder:text-gray-400 focus:border-blue-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                />
              </div>

              {/* Short Description */}
              <div>
                <label className="mb-1 block text-sm font-medium text-gray-800">
                  Short Description / Subtitle <span className="text-red-500">*</span>
                </label>
                <input
                  value={subtitle}
                  onChange={(e) => setSubtitle(e.target.value)}
                  placeholder="e.g., Transform your financial data into actionable insights"
                  className="w-full rounded-full border border-gray-200 bg-gray-50 px-4 py-2.5 text-sm text-gray-800 placeholder:text-gray-400 focus:border-blue-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                />
              </div>

              {/* About the Product */}
              <div>
                <label className="mb-1 block text-sm font-medium text-gray-800">
                  About the Product <span className="text-red-500">*</span>
                </label>
                <textarea
                  value={about}
                  onChange={(e) => setAbout(e.target.value)}
                  rows={5}
                  placeholder="Describe the brochure purpose, features, and business value..."
                  className="w-full resize-y rounded-2xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-800 placeholder:text-gray-400 focus:border-blue-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                />
              </div>

              {/* Category Section */}
              <div>
                <label className="mb-1 block text-sm font-medium text-gray-800">
                  Category <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <select
                    value={showCategoryInput ? "create_new" : selectedCategoryId}
                    onChange={handleCategoryChange}
                    className="w-full appearance-none rounded-full border border-gray-200 bg-gray-50 px-4 py-2.5 pr-10 text-sm text-gray-800 focus:border-blue-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                    disabled={showCategoryInput}
                  >
                    <option value="">Select a category</option>
                    {categories.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name}
                      </option>
                    ))}
                    <option value="create_new" className="font-semibold text-blue-600">
                      + Create New Category
                    </option>
                  </select>
                </div>

                {/* Inline Category Creation Input */}
                {showCategoryInput && (
                  <div className="mt-3 rounded-2xl border border-blue-200 bg-blue-50/50 p-4">
                    <label className="mb-2 block text-sm font-medium text-gray-800">
                      New Category Name
                    </label>
                    <input
                      type="text"
                      value={newCategoryName}
                      onChange={(e) => setNewCategoryName(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") {
                          e.preventDefault()
                          handleCreateCategory()
                        }
                      }}
                      placeholder="e.g., Software Development"
                      className="w-full rounded-full border border-gray-200 bg-white px-4 py-2.5 text-sm text-gray-800 placeholder:text-gray-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                      autoFocus
                    />
                    <div className="mt-3 flex gap-2">
                      <button
                        type="button"
                        onClick={handleCancelCreateCategory}
                        className="flex-1 rounded-full border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 shadow-sm transition hover:bg-gray-50"
                      >
                        Cancel
                      </button>
                      <button
                        type="button"
                        onClick={handleCreateCategory}
                        disabled={isCreatingCategory || !newCategoryName.trim()}
                        className="flex-1 rounded-full bg-blue-500 px-4 py-2 text-sm font-semibold text-white shadow-md transition hover:bg-blue-600 disabled:cursor-not-allowed disabled:opacity-50"
                      >
                        {isCreatingCategory ? "Creating..." : "Create Category"}
                      </button>
                    </div>
                  </div>
                )}

                <p className="mt-2 text-xs text-gray-500">
                  {showCategoryInput
                    ? "Enter a name for the new category and click Create"
                    : "Select an existing category or create a new one from the dropdown"}
                </p>
              </div>

              {/* Brochure Source */}
              <div className="pt-2">
                <label className="mb-2 block text-sm font-medium text-gray-800">
                  Brochure Source <span className="text-red-500">*</span>
                </label>

                <div className="space-y-3">
                  {/* Slides option */}
                  <label
                    className={`block rounded-2xl border p-4 transition ${
                      sourceType === "slides"
                        ? "border-blue-400 ring-2 ring-blue-400/30"
                        : "border-gray-200 hover:border-gray-300"
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <input
                        type="radio"
                        name="source"
                        value="slides"
                        checked={sourceType === "slides"}
                        onChange={() => setSourceType("slides")}
                        className="mt-1.5 h-4 w-4 accent-blue-600"
                      />
                      <div className="flex-1">
                        <div className="mb-1 flex items-center gap-2 text-sm font-medium text-gray-800">
                          <Link2 className="h-4 w-4 text-blue-600" />
                          Link to Google Slides
                        </div>
                        <p className="mb-3 text-xs text-gray-500">
                          Embed an existing Google Slides presentation
                        </p>
                        <input
                          value={slidesUrl}
                          onChange={(e) => setSlidesUrl(e.target.value)}
                          placeholder="Paste the presentation URL or embed link"
                          className="mt-1 w-full rounded-full border border-gray-200 bg-white px-4 py-2.5 text-sm text-gray-800 placeholder:text-gray-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                        />
                      </div>
                    </div>
                  </label>

                  {/* Images option */}
                  <label
                    className={`block rounded-2xl border p-4 transition ${
                      sourceType === "images"
                        ? "border-blue-400 ring-2 ring-blue-400/30"
                        : "border-gray-200 hover:border-gray-300"
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <input
                        type="radio"
                        name="source"
                        value="images"
                        checked={sourceType === "images"}
                        onChange={() => setSourceType("images")}
                        className="mt-1.5 h-4 w-4 accent-blue-600"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="mb-1 flex items-center gap-2 text-sm font-medium text-gray-800">
                          <ImagesIcon className="h-4 w-4 text-blue-600" />
                          Upload Brochure
                        </div>
                        <p className="text-xs text-gray-500">
                          Upload multiple images representing brochure pages
                        </p>

                        {/* Show existing documents in edit mode */}
                        {isEditMode && existingDocuments.length > 0 && (
                          <div className="mt-3">
                            <p className="mb-2 text-xs font-medium text-gray-700">Existing Documents:</p>
                            <ul className="space-y-2">
                              {existingDocuments.map((doc, i) => (
                                <li
                                  key={doc.id}
                                  className="flex items-center justify-between gap-2 rounded-lg border border-gray-200 bg-gray-50 px-3 py-2 text-xs"
                                >
                                  <a
                                    href={doc.documentURL}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="min-w-0 flex-1 truncate text-blue-600 hover:underline"
                                    title={doc.documentName}
                                  >
                                    {doc.documentName}
                                  </a>
                                  <button
                                    type="button"
                                    onClick={() => removeExistingDocument(i)}
                                    className="flex-shrink-0 rounded-full p-1 text-gray-400 hover:bg-gray-100 hover:text-gray-600"
                                  >
                                    <X className="h-3.5 w-3.5" />
                                  </button>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}

                        {/* Inner dropzone for multiple images */}
                        <div
                          onDragOver={(e) => e.preventDefault()}
                          onDrop={onDropPages}
                          className="mt-3 rounded-2xl border-2 border-dashed border-gray-300 bg-gray-50 p-6 text-center text-gray-600"
                        >
                          <input
                            ref={pagesInputRef}
                            type="file"
                            accept={validFileExtensions.map((ext) => `.${ext}`).join(",")}
                            multiple
                            onChange={(e) => {
                              const files = Array.from(e.target.files || [])
                              handlePageFiles(files)
                            }}
                            className="hidden"
                          />
                          <button
                            type="button"
                            onClick={() => pagesInputRef.current?.click()}
                            className="inline-flex items-center gap-2 rounded-full border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 shadow-sm transition hover:bg-gray-50"
                          >
                            <UploadCloud className="h-4 w-4" />
                            Click to upload or drag and drop
                          </button>
                          <p className="mt-2 text-xs text-gray-500">
                            {validFileExtensions.join(", ").toUpperCase()} (multiple files allowed)
                          </p>
                        </div>

                        {/* Show new files to be uploaded */}
                        {pageImages.length > 0 && (
                          <ul className="mx-auto mt-4 w-full max-w-md space-y-2 text-left">
                            {pageImages.map((f, i) => (
                              <li
                                key={`${f.name}-${i}`}
                                className="flex items-center justify-between gap-2 rounded-lg border border-gray-200 bg-white px-3 py-2 text-xs"
                              >
                                <span className="min-w-0 flex-1 truncate" title={f.name}>
                                  {f.name}
                                </span>
                                <button
                                  type="button"
                                  onClick={() => removePageImage(i)}
                                  className="flex-shrink-0 rounded-full p-1 text-gray-400 hover:bg-gray-100 hover:text-gray-600"
                                >
                                  <X className="h-3.5 w-3.5" />
                                </button>
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    </div>
                  </label>
                </div>
              </div>
            </div>

            {/* Right column */}
            <div className="flex flex-col gap-5">
              {/* Features */}
              <div>
                <div className="mb-1 flex items-center justify-between">
                  <label className="text-sm font-medium text-gray-800">Key Features / Modules</label>
                  <button
                    type="button"
                    onClick={addFeature}
                    className="inline-flex items-center justify-center rounded-full border border-gray-200 bg-white p-2 text-gray-700 shadow-sm transition hover:bg-gray-50"
                    aria-label="Add feature"
                    title="Add feature"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>
                <div className="flex items-center gap-2">
                  <input
                    value={featureInput}
                    onChange={(e) => setFeatureInput(e.target.value)}
                    onKeyDown={handleFeatureKeyDown}
                    placeholder="Add a feature..."
                    className="w-full rounded-full border border-gray-200 bg-gray-50 px-4 py-2.5 text-sm text-gray-800 placeholder:text-gray-400 focus:border-blue-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                  />
                </div>

                {features.length > 0 && (
                  <div className="mt-3 flex flex-wrap gap-2">
                    {features.map((f, i) => (
                      <Chip key={`${f}-${i}`} onRemove={() => removeFeature(i)}>
                        {f}
                      </Chip>
                    ))}
                  </div>
                )}
              </div>
              {/* Benefits */}
              <div>
                <div className="mb-1 flex items-center justify-between">
                  <label className="text-sm font-medium text-gray-800">Benefits</label>
                  <button
                    type="button"
                    onClick={() => {
                      const b = benefitInput.trim();
                      if (!b) return;
                      setBenefits(prev => [...prev, b]);
                      setBenefitInput("");
                    }}
                    className="inline-flex items-center justify-center rounded-full border border-gray-200 bg-white p-2 text-gray-700 shadow-sm transition hover:bg-gray-50"
                    aria-label="Add Benefits"
                    title="Add Benefits"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>
                <div className="flex items-center gap-2">
                  <input
                    value={benefitInput}
                    onChange={e => setBenefitInput(e.target.value)}
                    onKeyDown={e => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        const b = benefitInput.trim();
                        if (!b) return;
                        setBenefits(prev => [...prev, b]);
                        setBenefitInput("");
                      }
                    }}
                    placeholder="Add a feature..."
                    className="w-full rounded-full border border-gray-200 bg-gray-50 px-4 py-2.5 text-sm text-gray-800 placeholder:text-gray-400 focus:border-blue-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                  />
                </div>

                {benefits.length > 0 && (
                  <div className="mt-3 flex flex-wrap gap-2">
                    {benefits.map((b, i) => (
                      <Chip key={`benefit-${i}`} onRemove={() => setBenefits(prev => prev.filter((_, idx) => idx !== i))}>
                        {b}
                      </Chip>
                    ))}
                  </div>
                )}
              </div>

              {/* Technologies */}
              <div>
                <div className="mb-1 flex items-center justify-between">
                  <label className="text-sm font-medium text-gray-800">
                    Technologies Used <span className="text-red-500">*</span>
                  </label>
                  <button
                    type="button"
                    onClick={addTechnology}
                    className="inline-flex items-center justify-center rounded-full border border-gray-200 bg-white p-2 text-gray-700 shadow-sm transition hover:bg-gray-50"
                    aria-label="Add technology"
                    title="Add technology"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>
                <div className="flex items-center gap-2">
                  <input
                    value={techInput}
                    onChange={(e) => setTechInput(e.target.value)}
                    onKeyDown={handleTechKeyDown}
                    placeholder="Add custom technology..."
                    className="w-full rounded-full border border-gray-200 bg-gray-50 px-4 py-2.5 text-sm text-gray-800 placeholder:text-gray-400 focus:border-blue-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                  />
                </div>

                <div className="mt-3 max-h-44 overflow-y-auto rounded-xl border border-gray-100 p-2">
                  <div className="flex flex-wrap gap-2">
                    {technologies.map((t) => (
                      <Chip key={t} onRemove={() => removeTechnology(t)}>
                        {t}
                      </Chip>
                    ))}
                  </div>
                </div>

                {/* Suggest quick-adds from masters */}
                <div className="mt-2 flex flex-wrap gap-1">
                  {suggestionclickTechnologies.map((t, index) => (
                    <button
                      key={`quick-${t}-${index}`}
                      type="button"
                      onClick={() => addSuggestedTechnology(t)}
                      className="rounded-full border border-gray-200 bg-white px-3 py-1.5 text-xs text-gray-700 shadow-sm transition hover:bg-gray-50"
                      title={`Add ${t}`}
                    >
                      + {t}
                    </button>
                  ))}
                </div>
              </div>

              {/* Upload Image / Illustration */}
              <div>
                <label className="mb-1 block text-sm font-medium text-gray-800">
                  Upload Image / Illustration
                </label>
                <div
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={onDropHero}
                  className="flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-gray-300 bg-gray-50 p-6 text-center"
                >
                  <input
                    ref={heroInputRef}
                    type="file"
                    accept="image/png,image/jpeg,image/svg+xml"
                    onChange={(e) => {
                      const f = e.target.files?.[0]
                      if (!f) return
                      if (f.size > 5 * 1024 * 1024 * 1024) {
                        toast.error("Max file size is 5MB")
                        return
                      }
                      setHeroImage(f)
                    }}
                    className="hidden"
                  />
                  <UploadCloud className="h-8 w-8 text-gray-500" />
                  <p className="mt-2 text-sm text-gray-600">Click to upload or drag and drop</p>
                  <p className="text-xs text-gray-500">PNG, JPG, or SVG (max 5MB)</p>
                  <button
                    type="button"
                    onClick={() => heroInputRef.current?.click()}
                    className="mt-3 inline-flex items-center gap-2 rounded-full border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 shadow-sm transition hover:bg-gray-50"
                  >
                    Choose file
                  </button>
                </div>

                {heroPreview && (
                  <div className="mt-4 overflow-hidden rounded-xl border border-gray-200">
                    <img src={heroPreview} alt="Preview" className="h-32 w-full object-cover" />
                  </div>
                )}
              </div>

              {/* Badge */}
              <div>
                <label className="mb-2 block text-sm font-medium text-gray-800">Badge (Optional)</label>
                <select
                  value={badge}
                  onChange={(e) => setBadge(e.target.value)}
                  className="w-full rounded-full border border-gray-200 bg-gray-50 px-4 py-2.5 text-sm text-gray-800 focus:border-blue-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                >
                  <option value="">Select badge</option>
                  {badges.map((b) => (
                    <option key={b} value={b}>
                      {b}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Divider */}
          <div className="mt-6 border-t border-gray-200"></div>

          {/* Footer actions */}
          <div className="flex flex-col gap-3 pt-6 sm:flex-row sm:items-center sm:justify-center sm:gap-4">
            <button
              type="button"
              onClick={() => {
                resetForm()
                navigate("/dashboard")
              }}
              className="inline-flex w-full sm:w-[200px] items-center justify-center rounded-full border border-gray-300 bg-white px-8 py-3 text-sm font-medium text-gray-700 shadow-sm transition hover:bg-gray-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-gray-400/30"
            >
              Cancel
            </button>

            {/* {!isEditMode && (
              <button
                type="button"
                onClick={handleDraft}
                disabled={isLoaderActive}
                className="inline-flex w-full sm:w-[200px] items-center justify-center rounded-full border border-gray-300 bg-white px-8 py-3 text-sm font-medium text-gray-700 shadow-sm transition hover:bg-gray-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-gray-400/30 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {isLoaderActive ? "Saving..." : "Save as Draft"}
              </button>
            )} */}

            <button
              type="submit"
              disabled={isLoaderActive}
              className="inline-flex w-full sm:w-auto items-center justify-center gap-2.5 rounded-full bg-[#3B82F6] px-6 py-3.5 text-[15px] font-medium text-white shadow-sm transition-all hover:bg-[#2563EB] focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/50 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <svg className="h-4 w-4 fill-currentColor" viewBox="0 0 20 20">
                <path d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4z" />
              </svg>
              {isLoaderActive ? "Processing..." : isEditMode ? "Update Brochure" : "Save & Publish"}
            </button>
          </div>
        </form>
      </div>
    </main>
  )
}
