// // import { useMemo, useState, useEffect, useRef } from "react";
// // import { useNavigate } from "react-router-dom";
// // import { Search, Plus, SlidersHorizontal, ArrowUpDown, ChevronDown, Eye, Loader2, X } from "lucide-react";
// // import toast, { Toaster } from "react-hot-toast";


// // function Tag({ label }) {
// //   return (
// //     <span className="inline-flex items-center rounded-full border border-gray-200 bg-white px-2.5 py-1 text-xs font-medium text-gray-700 shadow-sm">
// //       {label}
// //     </span>
// //   );
// // }


// // function BrochureCard({ brochure }) {
// //   const technologiesArray = brochure.technologies
// //     ? brochure.technologies.split(',').map(t => t.trim()).filter(t => t)
// //     : [];
// //   const visibleTags = technologiesArray.slice(0, 3);
// //   const extraCount = Math.max(0, technologiesArray.length - visibleTags.length);


// //   const navigate = useNavigate();


// //   const handleViewDetails = () => {
// //     navigate(`/viewbrochure?brocher=${brochure.id}`);
// //   };


// //   return (
// //     <div className="group flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-gray-100 transition hover:-translate-y-0.5 hover:shadow-md">
// //       <div className="relative">
// //         <img
// //           src={brochure.imgageDbPath || "/placeholder.svg"}
// //           alt={`${brochure.brochureTitle} banner`}
// //           className="h-40 w-full object-cover"
// //         />
// //         {/* {brochure.badge && (
// //           <span className="absolute top-2 right-2 rounded-full bg-green-600 px-2.5 py-1 text-xs font-medium text-white shadow-sm">
// //             {brochure.badge}
// //           </span>
// //         )} */}
// //       </div>
// //       <div className="flex flex-1 flex-col gap-3 p-5">
// //         <div>
// //           <h3 className="text-base font-semibold text-gray-900">{brochure.brochureTitle}</h3>
// //           <p className="mt-1 text-sm text-gray-600">{brochure.shortDescription}</p>
// //         </div>


// //         {technologiesArray.length > 0 && (
// //           <div className="mt-1 flex flex-wrap gap-2">
// //             {visibleTags.map((t, index) => (
// //               <Tag key={index} label={t} />
// //             ))}
// //             {extraCount > 0 && <Tag label={`+${extraCount}`} />}
// //           </div>
// //         )}


// //         <div className="mt-auto pt-2">
// //           <button
// //             type="button"
// //             onClick={handleViewDetails}
// //             className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-gray-200 bg-white px-4 py-2 text-sm font-medium text-gray-700 transition hover:bg-blue-600 hover:text-white hover:border-blue-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/30"
// //           >
// //             <Eye className="h-4 w-4" />
// //             View Details
// //           </button>
// //         </div>
// //       </div>
// //     </div>
// //   );
// // }


// // export default function Dashboard() {
// //   const [query, setQuery] = useState("");
// //   const [sort, setSort] = useState("recent");
// //   const [selectedCategory, setSelectedCategory] = useState("all");
// //   const [isFilterOpen, setIsFilterOpen] = useState(false);
// //   const [isSortOpen, setIsSortOpen] = useState(false);
// //   const [brochures, setBrochures] = useState([]);
// //   const [categories, setCategories] = useState([]);
// //   const [loading, setLoading] = useState(true);
// //   const [error, setError] = useState(null);
// //   const navigate = useNavigate();
// //   const filterRef = useRef(null);
// //   const sortRef = useRef(null);


// //   // Close dropdown when clicking outside
// //   useEffect(() => {
// //     const handleClickOutside = (event) => {
// //       if (filterRef.current && !filterRef.current.contains(event.target)) {
// //         setIsFilterOpen(false);
// //       }
// //       if (sortRef.current && !sortRef.current.contains(event.target)) {
// //         setIsSortOpen(false);
// //       }
// //     };


// //     document.addEventListener("mousedown", handleClickOutside);
// //     return () => document.removeEventListener("mousedown", handleClickOutside);
// //   }, []);


// //   // Fetch both brochures and categories on component mount
// //   useEffect(() => {
// //     const fetchData = async () => {
// //       try {
// //         setLoading(true);


// //         // Fetch both APIs in parallel
// //         const [brochuresResponse, categoriesResponse] = await Promise.all([
// //           fetch('${config.API_URL}Controller/GetAllBrochure', {
// //             method: 'GET',
// //             headers: { 'accept': '*/*' }
// //           }),
// //           fetch('${config.API_URL}MasterController/GetAllCategories', {
// //             method: 'GET',
// //             headers: { 'accept': '*/*' }
// //           })
// //         ]);


// //         // Check if both responses are ok
// //         if (!brochuresResponse.ok) {
// //           throw new Error(`Failed to fetch brochures: ${brochuresResponse.status}`);
// //         }
// //         if (!categoriesResponse.ok) {
// //           throw new Error(`Failed to fetch categories: ${categoriesResponse.status}`);
// //         }


// //         // Parse both responses
// //         const brochuresResult = await brochuresResponse.json();
// //         const categoriesResult = await categoriesResponse.json();


// //         // Handle brochures
// //         if (brochuresResult.success && brochuresResult.data) {
// //           const activeBrochures = brochuresResult.data.filter(b => b.isActive);
// //           setBrochures(activeBrochures);
// //         } else {
// //           throw new Error(brochuresResult.message || 'Failed to fetch brochures');
// //         }


// //         // Handle categories
// //         if (categoriesResult.success && categoriesResult.data) {
// //           const activeCategories = categoriesResult.data
// //             .filter(c => c.isActive)
// //             .sort((a, b) => a.name.localeCompare(b.name));
// //           setCategories(activeCategories);
// //         } else {
// //           throw new Error(categoriesResult.message || 'Failed to fetch categories');
// //         }


// //       } catch (err) {
// //         setError(err.message);
// //         toast.error(`Failed to load data: ${err.message}`);
// //       } finally {
// //         setLoading(false);
// //       }
// //     };


// //     fetchData();
// //   }, []);


// //   // Filter brochures based on category and search query
// //   const filtered = useMemo(() => {
// //     let result = brochures;


// //     // Filter by category - check if brochureTitle contains ANY word from the selected category
// //     if (selectedCategory !== "all") {
// //       result = result.filter((b) => {
// //         const titleLower = b.brochureTitle?.toLowerCase() || "";
// //         // Split category name into individual words and check if any word exists in the title
// //         const categoryWords = selectedCategory.toLowerCase().split(/\s+/).filter(word => word.length > 0);
// //         return categoryWords.some(word => titleLower.includes(word));
// //       });
// //     }


// //     // Filter by search query
// //     const q = query.trim().toLowerCase();
// //     if (q) {
// //       result = result.filter((b) => {
// //         const inTitle = b.brochureTitle?.toLowerCase().includes(q);
// //         const inDescription = b.shortDescription?.toLowerCase().includes(q);
// //         const inTechnologies = b.technologies?.toLowerCase().includes(q);
// //         const inCategory = b.category?.toLowerCase().includes(q);
// //         const inKeyFeatures = b.keyFeatures?.toLowerCase().includes(q);


// //         return inTitle || inDescription || inTechnologies || inCategory || inKeyFeatures;
// //       });
// //     }


// //     return result;
// //   }, [query, brochures, selectedCategory]);


// //   // Sort brochures with enhanced alphabetical ordering
// //   const sortedBrochures = useMemo(() => {
// //     const sorted = [...filtered];


// //     if (sort === "recent") {
// //       // Sort by createdOn descending (most recent first)
// //       return sorted.sort((a, b) => new Date(b.createdOn) - new Date(a.createdOn));
// //     } else if (sort === "name") {
// //       // Sort by brochureTitle alphabetically (A-Z) with case-insensitive comparison
// //       return sorted.sort((a, b) => 
// //         a.brochureTitle.localeCompare(b.brochureTitle, undefined, { 
// //           sensitivity: 'base',
// //           numeric: true 
// //         })
// //       );
// //     } else if (sort === "shared") {
// //       // Sort by most shared (you can implement this based on your data)
// //       // For now, keeping same as recent
// //       return sorted.sort((a, b) => new Date(b.createdOn) - new Date(a.createdOn));
// //     }


// //     return sorted;
// //   }, [filtered, sort]);


// //   const handleCreate = () => {
// //     navigate("/createBrochure");
// //   };


// //   const handleSortSelect = (sortType) => {
// //     setSort(sortType);
// //     setIsSortOpen(false);
// //   };


// //   const handleCategorySelect = (categoryName) => {
// //     setSelectedCategory(categoryName);
// //     setIsFilterOpen(false);
// //   };


// //   const handleClearFilter = () => {
// //     setSelectedCategory("all");
// //   };


// //   // Get the display text for the current sort
// //   const getSortDisplayText = () => {
// //     switch (sort) {
// //       case "recent":
// //         return "Most Recent";
// //       case "name":
// //         return "Name (A-Z)";
// //       case "shared":
// //         return "Most Shared";
// //       default:
// //         return "Most Recent";
// //     }
// //   };


// //   return (
// //     <main className="w-full bg-gray-50">
// //       <Toaster position="top-right" />


// //       <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
// //         {/* Header */}
// //         <header className="mb-8 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
// //           <div>
// //             <h1 className="text-2xl font-semibold text-gray-900">Brochure Collection</h1>
// //             <p className="mt-2 text-sm text-gray-600">
// //               Explore and share our comprehensive collection of technology solutions
// //             </p>
// //           </div>


// //           <div className="flex w-full items-center justify-start gap-3 sm:w-auto sm:justify-end">
// //             <button
// //               type="button"
// //               onClick={handleCreate}
// //               className="inline-flex items-center gap-2 rounded-full bg-green-600 px-4 py-2 text-sm font-medium text-white shadow-sm transition hover:bg-green-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-green-500/30"
// //             >
// //               <Plus className="h-4 w-4" />
// //               Create New Brochure
// //             </button>
// //           </div>
// //         </header>


// //         {/* Active Filter Badge */}
// //         {selectedCategory !== "all" && (
// //           <div className="mb-4">
// //             <div className="inline-flex items-center gap-2 rounded-full bg-green-50 border border-green-200 px-3 py-1.5">
// //               <span className="text-sm font-medium text-green-700">
// //                 Category: {selectedCategory}
// //               </span>
// //               <button
// //                 onClick={handleClearFilter}
// //                 className="text-green-600 hover:text-green-800 transition"
// //                 aria-label="Clear filter"
// //               >
// //                 <X className="h-4 w-4" />
// //               </button>
// //             </div>
// //           </div>
// //         )}


// //         {/* Controls */}
// //         <section className="mb-6 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center">
// //           {/* Search */}
// //           <div className="relative flex-1">
// //             <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
// //             <input
// //               type="text"
// //               value={query}
// //               onChange={(e) => setQuery(e.target.value)}
// //               placeholder="Search by brochure name or technology..."
// //               className="w-full rounded-full border border-gray-200 bg-white py-2.5 pl-9 pr-4 text-sm text-gray-700 shadow-sm placeholder:text-gray-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
// //             />
// //           </div>


// //           {/* Filter by Category */}
// //           <div className="relative" ref={filterRef}>
// //             <button
// //               type="button"
// //               onClick={() => setIsFilterOpen(!isFilterOpen)}
// //               className={`inline-flex items-center gap-2 rounded-full border border-gray-200 bg-white px-4 py-2 text-sm font-medium text-gray-700 border-blue-500 shadow-sm transition hover:bg-gray-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-green-500/30`}
// //             >
// //               <SlidersHorizontal className="h-4 w-4" />
// //               Filter
// //               <ChevronDown
// //                 className={`h-4 w-4 text-gray-400 transition-transform ${isFilterOpen ? "rotate-180" : ""
// //                   }`}
// //               />
// //             </button>


// //             {isFilterOpen && (
// //               <div className="absolute right-0 z-50 mt-2 w-64 rounded-lg border border-gray-200 bg-white shadow-lg">
// //                 <div className="p-2">
// //                   <div className="mb-2 px-3 py-2">
// //                     <p className="text-xs font-semibold uppercase text-gray-500">
// //                       Filter by Category
// //                     </p>
// //                   </div>


// //                   <button
// //                     onClick={() => handleCategorySelect("all")}
// //                     className={`w-full rounded-md px-3 py-2 text-left text-sm transition ${selectedCategory === "all"
// //                         ? "bg-blue-50 font-medium text-blue-700"
// //                         : "text-gray-700 hover:bg-gray-50"
// //                       }`}
// //                   >
// //                     All Categories
// //                     {selectedCategory === "all" && (
// //                       <span className="ml-2 text-xs text-blue-600">✓</span>
// //                     )}
// //                   </button>


// //                   <div className="my-2 border-t border-gray-100"></div>


// //                   <div className="max-h-64 overflow-y-auto">
// //                     {categories.length > 0 ? (
// //                       categories.map((category) => (
// //                         <button
// //                           key={category.id}
// //                           onClick={() => handleCategorySelect(category.name)}
// //                           className={`w-full rounded-md px-3 py-2 text-left text-sm transition ${selectedCategory === category.name
// //                               ? "bg-blue-50 font-medium text-blue-700"
// //                               : "text-gray-700 hover:bg-gray-50"
// //                             }`}
// //                         >
// //                           {category.name}
// //                           {selectedCategory === category.name && (
// //                             <span className="ml-2 text-xs text-blue-600">✓</span>
// //                           )}
// //                         </button>
// //                       ))
// //                     ) : (
// //                       <div className="px-3 py-2 text-sm text-gray-500">
// //                         No categories available
// //                       </div>
// //                     )}
// //                   </div>
// //                 </div>
// //               </div>
// //             )}
// //           </div>



// //           {/* Sort */}
// //           <div className="relative" ref={sortRef}>
// //             <button
// //               type="button"
// //               onClick={() => setIsSortOpen(!isSortOpen)}
// //               className="inline-flex items-center gap-2 rounded-full border border-gray-200 bg-white px-4 py-2 text-sm font-medium text-gray-700 shadow-sm transition hover:bg-gray-50 focus:outline-none border-blue-500 focus-visible:ring-2 focus-visible:ring-green-500/30"
// //             >
// //               <ArrowUpDown className="h-4 w-4" />
// //               {getSortDisplayText()}
// //               <ChevronDown className={`h-4 w-4 text-gray-400 transition-transform ${isSortOpen ? "rotate-180" : ""}`} />
// //             </button>


// //             {/* Sort Dropdown Menu */}
// //             {isSortOpen && (
// //               <div className="absolute right-0 z-50 mt-2 w-52 rounded-lg border border-gray-200 bg-white shadow-lg">
// //                 <div className="p-2">
// //                   <button
// //                     onClick={() => handleSortSelect("recent")}
// //                     className={`w-full rounded-md px-3 py-2 text-left text-sm transition ${sort === "recent"
// //                         ? "bg-blue-50 font-medium text-blue-700"
// //                         : "text-gray-700 hover:bg-gray-50"
// //                       }`}
// //                   >
// //                     Most Recent
// //                     {sort === "recent" && (
// //                       <span className="ml-2 text-xs text-blue-600">✓</span>
// //                     )}
// //                   </button>


// //                   <button
// //                     onClick={() => handleSortSelect("shared")}
// //                     className={`w-full rounded-md px-3 py-2 text-left text-sm transition ${sort === "shared"
// //                         ? "bg-blue-50 font-medium text-blue-700"
// //                         : "text-gray-700 hover:bg-gray-50"
// //                       }`}
// //                   >
// //                     Most Shared
// //                     {sort === "shared" && (
// //                       <span className="ml-2 text-xs text-blue-600">✓</span>
// //                     )}
// //                   </button>


// //                   <button
// //                     onClick={() => handleSortSelect("name")}
// //                     className={`w-full rounded-md px-3 py-2 text-left text-sm transition ${sort === "name"
// //                         ? "bg-blue-50 font-medium text-blue-700"
// //                         : "text-gray-700 hover:bg-gray-50"
// //                       }`}
// //                   >
// //                     Name (A-Z)
// //                     {sort === "name" && (
// //                       <span className="ml-2 text-xs text-blue-600">✓</span>
// //                     )}
// //                   </button>
// //                 </div>
// //               </div>
// //             )}
// //           </div>
// //         </section>


// //         {/* Loading State */}
// //         {loading && (
// //           <div className="flex items-center justify-center py-12">
// //             <Loader2 className="h-8 w-8 animate-spin text-green-600" />
// //             <span className="ml-3 text-sm text-gray-600">Loading brochures...</span>
// //           </div>
// //         )}


// //         {/* Error State */}
// //         {error && !loading && (
// //           <div className="mt-12 rounded-2xl border border-red-200 bg-red-50 p-8 text-center">
// //             <p className="text-sm font-medium text-red-800">Error loading data</p>
// //             <p className="mt-1 text-xs text-red-600">{error}</p>
// //           </div>
// //         )}


// //         {/* Grid */}
// //         {!loading && !error && (
// //           <section>
// //             <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
// //               {sortedBrochures.map((b) => (
// //                 <BrochureCard key={b.id} brochure={b} />
// //               ))}
// //             </div>


// //             {sortedBrochures.length === 0 && brochures.length > 0 && (
// //               <div className="mt-12 rounded-2xl border border-dashed border-gray-200 bg-white p-8 text-center text-sm text-gray-600">
// //                 <p className="text-base font-medium text-gray-900 mb-2">No matching brochures found</p>
// //                 <p className="text-sm text-gray-600">
// //                   No brochures found with "{selectedCategory}" in their title. Try selecting a different category or clear the filter.
// //                 </p>
// //               </div>
// //             )}


// //             {brochures.length === 0 && (
// //               <div className="mt-12 rounded-2xl border border-dashed border-gray-200 bg-white p-8 text-center">
// //                 <p className="text-sm font-medium text-gray-900">No brochures available</p>
// //                 <p className="mt-1 text-xs text-gray-600">Create your first brochure to get started</p>
// //               </div>
// //             )}
// //           </section>
// //         )}
// //       </div>
// //     </main>
// //   );
// // }


// // dashboard.js
// import { useMemo, useState, useEffect, useRef } from "react";
// import { useNavigate } from "react-router-dom";
// import { Search, Plus, SlidersHorizontal, ArrowUpDown, ChevronDown, Eye, Loader2, X } from "lucide-react";
// import toast, { Toaster } from "react-hot-toast";
// import config from "../../services/config";

// function Tag({ label }) {
//   return (
//     <span className="inline-flex items-center rounded-full border border-gray-200 bg-white px-2.5 py-1 text-xs font-medium text-gray-700 shadow-sm">
//       {label}
//     </span>
//   );
// }

// function BrochureCard({ brochure }) {
//   const technologiesArray = brochure.technologies
//     ? brochure.technologies.split(',').map(t => t.trim()).filter(t => t)
//     : [];
//   const visibleTags = technologiesArray.slice(0, 3);
//   const extraCount = Math.max(0, technologiesArray.length - visibleTags.length);

//   const navigate = useNavigate();

//   const handleViewDetails = () => {
//     navigate(`/viewbrochure?brocher=${brochure.id}`);
//   };

//   return (
//     <div className="group flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-gray-100 transition hover:-translate-y-0.5 hover:shadow-md">
//       <div className="relative">
//         <img
//           src={brochure.imgageDbPath || "/placeholder.svg"}
//           alt={`${brochure.brochureTitle} banner`}
//           className="h-40 w-full object-cover"
//         />
//         {brochure.badge && (
//           <span className="absolute top-2 right-2 rounded-full bg-blue-600 px-2.5 py-1 text-xs font-medium text-white shadow-sm">
//             {brochure.badge}
//           </span>
//         )}
//       </div>
//       <div className="flex flex-1 flex-col gap-3 p-5">
//         <div>
//           <h3 className="text-base font-semibold text-gray-900">{brochure.brochureTitle}</h3>
//           <p className="mt-1 text-sm text-gray-600">{brochure.shortDescription}</p>
//         </div>

//         {technologiesArray.length > 0 && (
//           <div className="mt-1 flex flex-wrap gap-2">
//             {visibleTags.map((t, index) => (
//               <Tag key={index} label={t} />
//             ))}
//             {extraCount > 0 && <Tag label={`+${extraCount}`} />}
//           </div>
//         )}

//         <div className="mt-auto pt-2">
//           <button
//             type="button"
//             onClick={handleViewDetails}
//             className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-gray-200 bg-white px-4 py-2 text-sm font-medium text-gray-700 transition hover:bg-blue-600 hover:text-white hover:border-blue-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/30"
//           >
//             <Eye className="h-4 w-4" />
//             View Details
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default function Dashboard() {
//   const [query, setQuery] = useState("");
//   const [sort, setSort] = useState("recent");
//   const [selectedCategory, setSelectedCategory] = useState("all");
//   const [isFilterOpen, setIsFilterOpen] = useState(false);
//   const [isSortOpen, setIsSortOpen] = useState(false);
//   const [brochures, setBrochures] = useState([]);
//   const [categories, setCategories] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);
//   const [userRole, setUserRole] = useState(null); // Added state for user role
//   const navigate = useNavigate();
//   const filterRef = useRef(null);
//   const sortRef = useRef(null);

//   // Close dropdown when clicking outside
//   useEffect(() => {
//     const handleClickOutside = (event) => {
//       if (filterRef.current && !filterRef.current.contains(event.target)) {
//         setIsFilterOpen(false);
//       }
//       if (sortRef.current && !sortRef.current.contains(event.target)) {
//         setIsSortOpen(false);
//       }
//     };

//     document.addEventListener("mousedown", handleClickOutside);
//     return () => document.removeEventListener("mousedown", handleClickOutside);
//   }, []);

//   // Fetch both brochures and categories on component mount
//   useEffect(() => {
//     const fetchData = async () => {
//       try {
//         setLoading(true);

//         const userId = localStorage.getItem("user_id");
//         const userRoleFromStorage = localStorage.getItem("RoleName");

//         if (!userId) {
//           throw new Error("User not authenticated. Please login.");
//         }

//         // Set user role in state
//         setUserRole(userRoleFromStorage);

//         // Choose API endpoint based on role
//         const brochureApiUrl =
//           userRoleFromStorage === "Admin"
//             ? `${config.API_URL}Controller/GetAllBrochureByUserId?UserId=${userId}`
//             : `${config.API_URL}Controller/GetAllBrochure`;

//         // Fetch both APIs in parallel (brochures + categories)
//         const [brochuresResponse, categoriesResponse] = await Promise.all([
//           fetch(brochureApiUrl, {
//             method: "GET",
//             headers: { accept: "*/*" },
//           }),
//           fetch(`${config.API_URL}MasterController/GetAllCategories`, {
//             method: "GET",
//             headers: { accept: "*/*" },
//           }),
//         ]);
        

//         // Validate responses
//         if (!brochuresResponse.ok) {
//           throw new Error(`Failed to fetch brochures: ${brochuresResponse.status}`);
//         }
//         if (!categoriesResponse.ok) {
//           throw new Error(`Failed to fetch categories: ${categoriesResponse.status}`);
//         }

//         // Parse both responses
//         const brochuresResult = await brochuresResponse.json();
//         const categoriesResult = await categoriesResponse.json();

//         // Handle brochures
//         if (brochuresResult.success && brochuresResult.data) {
//           const activeBrochures = brochuresResult.data.filter((b) => b.isActive);
//           setBrochures(activeBrochures);
//         } else {
//           throw new Error(brochuresResult.message || "Failed to fetch brochures");
//         }

//         // Handle categories
//         if (categoriesResult.success && categoriesResult.data) {
//           const activeCategories = categoriesResult.data
//             .filter((c) => c.isActive)
//             .sort((a, b) => a.name.localeCompare(b.name));
//           setCategories(activeCategories);
//         } else {
//           throw new Error(categoriesResult.message || "Failed to fetch categories");
//         }
//       } catch (err) {
//         setError(err.message);
//         toast.error(`Failed to load data: ${err.message}`);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchData();
//   }, []);

//   // Filter brochures based on category and search query
//   const filtered = useMemo(() => {
//     let result = brochures;

//     // Filter by category - check if brochureTitle contains ANY word from the selected category
//     if (selectedCategory !== "all") {
//       result = result.filter((b) => {
//         const titleLower = b.brochureTitle?.toLowerCase() || "";
//         // Split category name into individual words and check if any word exists in the title
//         const categoryWords = selectedCategory.toLowerCase().split(/\s+/).filter(word => word.length > 0);
//         return categoryWords.some(word => titleLower.includes(word));
//       });
//     }

//     // Filter by search query
//     const q = query.trim().toLowerCase();
//     if (q) {
//       result = result.filter((b) => {
//         const inTitle = b.brochureTitle?.toLowerCase().includes(q);
//         const inDescription = b.shortDescription?.toLowerCase().includes(q);
//         const inTechnologies = b.technologies?.toLowerCase().includes(q);
//         const inCategory = b.category?.toLowerCase().includes(q);
//         const inKeyFeatures = b.keyFeatures?.toLowerCase().includes(q);

//         return inTitle || inDescription || inTechnologies || inCategory || inKeyFeatures;
//       });
//     }

//     return result;
//   }, [query, brochures, selectedCategory]);

//   // Sort brochures with enhanced alphabetical ordering
//   const sortedBrochures = useMemo(() => {
//     const sorted = [...filtered];

//     if (sort === "recent") {
//       // Sort by createdOn descending (most recent first)
//       return sorted.sort((a, b) => new Date(b.createdOn) - new Date(a.createdOn));
//     } else if (sort === "name") {
//       // Sort by brochureTitle alphabetically (A-Z) with case-insensitive comparison
//       return sorted.sort((a, b) => 
//         a.brochureTitle.localeCompare(b.brochureTitle, undefined, { 
//           sensitivity: 'base',
//           numeric: true 
//         })
//       );
//     } else if (sort === "shared") {
//       // Sort by most shared (you can implement this based on your data)
//       // For now, keeping same as recent
//       return sorted.sort((a, b) => new Date(b.createdOn) - new Date(a.createdOn));
//     }

//     return sorted;
//   }, [filtered, sort]);

//   const handleCreate = () => {
//     navigate("/createBrochure");
//   };

//   const handleSortSelect = (sortType) => {
//     setSort(sortType);
//     setIsSortOpen(false);
//   };

//   const handleCategorySelect = (categoryName) => {
//     setSelectedCategory(categoryName);
//     setIsFilterOpen(false);
//   };

//   const handleClearFilter = () => {
//     setSelectedCategory("all");
//   };

//   // Get the display text for the current sort
//   const getSortDisplayText = () => {
//     switch (sort) {
//       case "recent":
//         return "Most Recent";
//       case "name":
//         return "Name (A-Z)";
//       case "shared":
//         return "Most Shared";
//       default:
//         return "Most Recent";
//     }
//   };

//   return (
//     <main className="w-full bg-gray-50">
//       <Toaster position="top-right" />

//       <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
//         {/* Header */}
//         <header className="mb-8 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
//           <div>
//             <h1 className="text-2xl font-medium text-gray-900">Brochure Collection</h1>
//             <p className="mt-2 text-sm text-gray-600">
//               Explore and share our comprehensive collection of technology solutions
//             </p>
//           </div>

//           {/* Show Create New Brochure button ONLY for Admin users */}
//           {userRole === "Admin" && (
//             <div className="flex w-full items-center justify-start gap-3 sm:w-auto sm:justify-end">
//               <button
//                 type="button"
//                 onClick={handleCreate}
//                 className="inline-flex items-center gap-2 rounded-full bg-green-600 px-4 py-2 text-sm font-medium text-white shadow-sm transition hover:bg-green-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-green-500/30"
//               >
//                 <Plus className="h-4 w-4" />
//                 Create New Brochure
//               </button>
//             </div>
//           )}
//         </header>

//         {/* Active Filter Badge */}
//         {selectedCategory !== "all" && (
//           <div className="mb-4">
//             <div className="inline-flex items-center gap-2 rounded-full bg-blue-50 border border-blue-200 px-3 py-1.5">
//               <span className="text-sm font-medium text-blue-700">
//                 Category: {selectedCategory}
//               </span>
//               <button
//                 onClick={handleClearFilter}
//                 className="text-blue-600 hover:text-blue-800 transition"
//                 aria-label="Clear filter"
//               >
//                 <X className="h-4 w-4" />
//               </button>
//             </div>
//           </div>
//         )}

//         {/* Controls */}
//         <section className="mb-6 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center">
//           {/* Search */}
//           <div className="relative flex-1">
//             <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
//             <input
//               type="text"
//               value={query}
//               onChange={(e) => setQuery(e.target.value)}
//               placeholder="Search by brochure name or technology..."
//               className="w-full rounded-full border border-gray-200 bg-white py-2.5 pl-9 pr-4 text-sm text-gray-700 shadow-sm placeholder:text-gray-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
//             />
//           </div>

//           {/* Filter by Category */}
//           <div className="relative" ref={filterRef}>
//             <button
//               type="button"
//               onClick={() => setIsFilterOpen(!isFilterOpen)}
//               className={`inline-flex items-center gap-2 rounded-full border border-gray-200 bg-white px-4 py-2 text-sm font-medium text-gray-700 border-blue-500 shadow-sm transition hover:bg-gray-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-green-500/30`}
//             >
//               <SlidersHorizontal className="h-4 w-4" />
//               Filter
//               <ChevronDown
//                 className={`h-4 w-4 text-gray-400 transition-transform ${isFilterOpen ? "rotate-180" : ""
//                   }`}
//               />
//             </button>

//             {isFilterOpen && (
//               <div className="absolute right-0 z-50 mt-2 w-64 rounded-lg border border-gray-200 bg-white shadow-lg">
//                 <div className="p-2">
//                   <div className="mb-2 px-3 py-2">
//                     <p className="text-xs font-semibold uppercase text-gray-500">
//                       Filter by Category
//                     </p>
//                   </div>

//                   <button
//                     onClick={() => handleCategorySelect("all")}
//                     className={`w-full rounded-md px-3 py-2 text-left text-sm transition ${selectedCategory === "all"
//                         ? "bg-blue-50 font-medium text-blue-700"
//                         : "text-gray-700 hover:bg-gray-50"
//                       }`}
//                   >
//                     All Categories
//                     {selectedCategory === "all" && (
//                       <span className="ml-2 text-xs text-blue-600">✓</span>
//                     )}
//                   </button>

//                   <div className="my-2 border-t border-gray-100"></div>

//                   <div className="max-h-64 overflow-y-auto">
//                     {categories.length > 0 ? (
//                       categories.map((category) => (
//                         <button
//                           key={category.id}
//                           onClick={() => handleCategorySelect(category.name)}
//                           className={`w-full rounded-md px-3 py-2 text-left text-sm transition ${selectedCategory === category.name
//                               ? "bg-blue-50 font-medium text-blue-700"
//                               : "text-gray-700 hover:bg-gray-50"
//                             }`}
//                         >
//                           {category.name}
//                           {selectedCategory === category.name && (
//                             <span className="ml-2 text-xs text-blue-600">✓</span>
//                           )}
//                         </button>
//                       ))
//                     ) : (
//                       <div className="px-3 py-2 text-sm text-gray-500">
//                         No categories available
//                       </div>
//                     )}
//                   </div>
//                 </div>
//               </div>
//             )}
//           </div>

//           {/* Sort */}
//           <div className="relative" ref={sortRef}>
//             <button
//               type="button"
//               onClick={() => setIsSortOpen(!isSortOpen)}
//               className="inline-flex items-center gap-2 rounded-full border border-gray-200 bg-white px-4 py-2 text-sm font-medium text-gray-700 shadow-sm transition hover:bg-gray-50 focus:outline-none border-blue-500 focus-visible:ring-2 focus-visible:ring-green-500/30"
//             >
//               <ArrowUpDown className="h-4 w-4" />
//               {getSortDisplayText()}
//               <ChevronDown className={`h-4 w-4 text-gray-400 transition-transform ${isSortOpen ? "rotate-180" : ""}`} />
//             </button>

//             {/* Sort Dropdown Menu */}
//             {isSortOpen && (
//               <div className="absolute right-0 z-50 mt-2 w-52 rounded-lg border border-gray-200 bg-white shadow-lg">
//                 <div className="p-2">
//                   <button
//                     onClick={() => handleSortSelect("recent")}
//                     className={`w-full rounded-md px-3 py-2 text-left text-sm transition ${sort === "recent"
//                         ? "bg-blue-50 font-medium text-blue-700"
//                         : "text-gray-700 hover:bg-gray-50"
//                       }`}
//                   >
//                     Most Recent
//                     {sort === "recent" && (
//                       <span className="ml-2 text-xs text-blue-600">✓</span>
//                     )}
//                   </button>

//                   <button
//                     onClick={() => handleSortSelect("shared")}
//                     className={`w-full rounded-md px-3 py-2 text-left text-sm transition ${sort === "shared"
//                         ? "bg-blue-50 font-medium text-blue-700"
//                         : "text-gray-700 hover:bg-gray-50"
//                       }`}
//                   >
//                     Most Shared
//                     {sort === "shared" && (
//                       <span className="ml-2 text-xs text-blue-600">✓</span>
//                     )}
//                   </button>

//                   <button
//                     onClick={() => handleSortSelect("name")}
//                     className={`w-full rounded-md px-3 py-2 text-left text-sm transition ${sort === "name"
//                         ? "bg-blue-50 font-medium text-blue-700"
//                         : "text-gray-700 hover:bg-gray-50"
//                       }`}
//                   >
//                     Name (A-Z)
//                     {sort === "name" && (
//                       <span className="ml-2 text-xs text-blue-600">✓</span>
//                     )}
//                   </button>
//                 </div>
//               </div>
//             )}
//           </div>
//         </section>

//         {/* Loading State */}
//         {loading && (
//           <div className="flex items-center justify-center py-12">
//             <Loader2 className="h-8 w-8 animate-spin text-green-600" />
//             <span className="ml-3 text-sm text-gray-600">Loading brochures...</span>
//           </div>
//         )}

//         {/* Error State */}
//         {error && !loading && (
//           <div className="mt-12 rounded-2xl border border-red-200 bg-red-50 p-8 text-center">
//             <p className="text-sm font-medium text-red-800">Error loading data</p>
//             <p className="mt-1 text-xs text-red-600">{error}</p>
//           </div>
//         )}

//         {/* Grid */}
//         {!loading && !error && (
//           <section>
//             <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
//               {sortedBrochures.map((b) => (
//                 <BrochureCard key={b.id} brochure={b} />
//               ))}
//             </div>

//             {sortedBrochures.length === 0 && brochures.length > 0 && (
//               <div className="mt-12 rounded-2xl border border-dashed border-gray-200 bg-white p-8 text-center text-sm text-gray-600">
//                 <p className="text-base font-medium text-gray-900 mb-2">No matching brochures found</p>
//                 <p className="text-sm text-gray-600">
//                   No brochures found with "{selectedCategory}" in their title. Try selecting a different category or clear the filter.
//                 </p>
//               </div>
//             )}

//             {brochures.length === 0 && (
//               <div className="mt-12 rounded-2xl border border-dashed border-gray-200 bg-white p-8 text-center">
//                 <p className="text-sm font-medium text-gray-900">No brochures available</p>
//                 {/* Show different message for non-Admin users */}
//                 {userRole === "Admin" ? (
//                   <p className="mt-1 text-xs text-gray-600">Create your first brochure to get started</p>
//                 ) : (
//                   <p className="mt-1 text-xs text-gray-600">Contact your administrator to create brochures</p>
//                 )}
//               </div>
//             )}
//           </section>
//         )}
//       </div>
//     </main>
//   );
// }



import { useMemo, useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { Search, Plus, SlidersHorizontal, ArrowUpDown, ChevronDown, Eye, Loader2, X } from "lucide-react";
import toast, { Toaster } from "react-hot-toast";
import config from "../../services/config";

function Tag({ label }) {
  return (
    <span className="inline-flex items-center rounded-full border border-gray-200 bg-white px-2.5 py-1 text-xs font-medium text-gray-700 shadow-sm">
      {label}
    </span>
  );
}

function BrochureCard({ brochure }) {
  const technologiesArray = brochure.technologies
    ? brochure.technologies.split(',').map(t => t.trim()).filter(t => t)
    : [];
  const visibleTags = technologiesArray.slice(0, 3);
  const extraCount = Math.max(0, technologiesArray.length - visibleTags.length);

  const navigate = useNavigate();

  const handleViewDetails = () => {
    navigate(`/viewbrochure?brocher=${brochure.id}`);
  };

  return (
    <div className="group flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-gray-100 transition hover:-translate-y-0.5 hover:shadow-md">
      <div className="relative">
        <img
          src={brochure.imgageDbPath || "/placeholder.svg"}
          alt={`${brochure.brochureTitle} banner`}
          className="h-40 w-full object-cover"
        />
        {brochure.badge && (
          <span className="absolute top-2 right-2 rounded-full bg-blue-600 px-2.5 py-1 text-xs font-medium text-white shadow-sm">
            {brochure.badge}
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-3 p-5">
        <div>
          <h3 className="text-base font-semibold text-gray-900">{brochure.brochureTitle}</h3>
          <p className="mt-1 text-sm text-gray-600">{brochure.shortDescription}</p>
        </div>

        {technologiesArray.length > 0 && (
          <div className="mt-1 flex flex-wrap gap-2">
            {visibleTags.map((t, index) => (
              <Tag key={index} label={t} />
            ))}
            {extraCount > 0 && <Tag label={`+${extraCount}`} />}
          </div>
        )}

        <div className="mt-auto pt-2">
          <button
            type="button"
            onClick={handleViewDetails}
            className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-gray-200 bg-white px-4 py-2 text-sm font-medium text-gray-700 transition hover:bg-blue-600 hover:text-white hover:border-blue-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/30"
          >
            <Eye className="h-4 w-4" />
            View Details
          </button>
        </div>
      </div>
    </div>
  );
}

export default function Dashboard() {
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("recent");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedTechnologies, setSelectedTechnologies] = useState([]);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [isTechOpen, setIsTechOpen] = useState(false);
  const [isSortOpen, setIsSortOpen] = useState(false);
  const [brochures, setBrochures] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [userRole, setUserRole] = useState(null); // Added state for user role
  const navigate = useNavigate();
  const filterRef = useRef(null);
  const techRef = useRef(null);
  const sortRef = useRef(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (filterRef.current && !filterRef.current.contains(event.target)) {
        setIsFilterOpen(false);
      }
      if (techRef.current && !techRef.current.contains(event.target)) {
        setIsTechOpen(false);
      }
      if (sortRef.current && !sortRef.current.contains(event.target)) {
        setIsSortOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Fetch both brochures and categories on component mount
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);

        const userId = localStorage.getItem("user_id");
        const userRoleFromStorage = localStorage.getItem("RoleName");

        if (!userId) {
          throw new Error("User not authenticated. Please login.");
        }

        // Set user role in state
        setUserRole(userRoleFromStorage);

        // Choose API endpoint based on role
        const brochureApiUrl =
          userRoleFromStorage === "Admin"
            ? `${config.API_URL}Controller/GetAllBrochureByUserId?UserId=${userId}`
            : `${config.API_URL}Controller/GetAllBrochure`;

        // Fetch both APIs in parallel (brochures + categories)
        const [brochuresResponse, categoriesResponse] = await Promise.all([
          fetch(brochureApiUrl, {
            method: "GET",
            headers: { accept: "*/*" },
          }),
          fetch(`${config.API_URL}MasterController/GetAllCategories`, {
            method: "GET",
            headers: { accept: "*/*" },
          }),
        ]);
        

        // Validate responses
        if (!brochuresResponse.ok) {
          throw new Error(`Failed to fetch brochures: ${brochuresResponse.status}`);
        }
        if (!categoriesResponse.ok) {
          throw new Error(`Failed to fetch categories: ${categoriesResponse.status}`);
        }

        // Parse both responses
        const brochuresResult = await brochuresResponse.json();
        const categoriesResult = await categoriesResponse.json();

        // Handle brochures
        if (brochuresResult.success && brochuresResult.data) {
          const activeBrochures = brochuresResult.data.filter((b) => b.isActive);
          setBrochures(activeBrochures);
        } else {
          throw new Error(brochuresResult.message || "Failed to fetch brochures");
        }

        // Handle categories
        if (categoriesResult.success && categoriesResult.data) {
          const activeCategories = categoriesResult.data
            .filter((c) => c.isActive)
            .sort((a, b) => a.name.localeCompare(b.name));
          setCategories(activeCategories);
        } else {
          throw new Error(categoriesResult.message || "Failed to fetch categories");
        }
      } catch (err) {
        setError(err.message);
        toast.error(`Failed to load data: ${err.message}`);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const uniqueTechnologies = useMemo(() => {
    const allTechs = new Set();
    brochures.forEach((b) => {
      if (b.technologies) {
        b.technologies.split(',').forEach((t) => allTechs.add(t.trim()));
      }
    });
    return Array.from(allTechs).sort((a, b) => a.localeCompare(b));
  }, [brochures]);

  const toggleTechnology = (tech) => {
    setSelectedTechnologies((prev) =>
      prev.includes(tech) ? prev.filter((t) => t !== tech) : [...prev, tech]
    );
  };

  const removeTechnology = (tech) => {
    setSelectedTechnologies((prev) => prev.filter((t) => t !== tech));
  };

  // Filter brochures based on category and search query
  const filtered = useMemo(() => {
    let result = brochures;

    // Filter by category - check if brochureTitle contains ANY word from the selected category
    if (selectedCategory !== "all") {
      result = result.filter((b) => {
        const titleLower = b.brochureTitle?.toLowerCase() || "";
        // Split category name into individual words and check if any word exists in the title
        const categoryWords = selectedCategory.toLowerCase().split(/\s+/).filter(word => word.length > 0);
        return categoryWords.some(word => titleLower.includes(word));
      });
    }

    // Filter by selected technologies
    if (selectedTechnologies.length > 0) {
      result = result.filter((b) => {
        const bTechs = b.technologies ? b.technologies.split(',').map((t) => t.trim().toLowerCase()) : [];
        return selectedTechnologies.some((st) => bTechs.includes(st.toLowerCase()));
      });
    }

    // Filter by search query
    const q = query.trim().toLowerCase();
    if (q) {
      result = result.filter((b) => {
        const inTitle = b.brochureTitle?.toLowerCase().includes(q);
        const inDescription = b.shortDescription?.toLowerCase().includes(q);
        const inTechnologies = b.technologies?.toLowerCase().includes(q);
        const inCategory = b.category?.toLowerCase().includes(q);
        const inKeyFeatures = b.keyFeatures?.toLowerCase().includes(q);

        return inTitle || inDescription || inTechnologies || inCategory || inKeyFeatures;
      });
    }

    return result;
  }, [query, brochures, selectedCategory, selectedTechnologies]);

  // Sort brochures with enhanced alphabetical ordering
  const sortedBrochures = useMemo(() => {
    const sorted = [...filtered];

    if (sort === "recent") {
      // Sort by createdOn descending (most recent first)
      return sorted.sort((a, b) => new Date(b.createdOn) - new Date(a.createdOn));
    } else if (sort === "name") {
      // Sort by brochureTitle alphabetically (A-Z) with case-insensitive comparison
      return sorted.sort((a, b) => 
        a.brochureTitle.localeCompare(b.brochureTitle, undefined, { 
          sensitivity: 'base',
          numeric: true 
        })
      );
    } else if (sort === "shared") {
      // Sort by most shared (you can implement this based on your data)
      // For now, keeping same as recent
      return sorted.sort((a, b) => new Date(b.createdOn) - new Date(a.createdOn));
    }

    return sorted;
  }, [filtered, sort]);

  const handleCreate = () => {
    navigate("/createBrochure");
  };

  const handleSortSelect = (sortType) => {
    setSort(sortType);
    setIsSortOpen(false);
  };

  const handleCategorySelect = (categoryName) => {
    setSelectedCategory(categoryName);
    setIsFilterOpen(false);
  };

  const handleClearFilter = () => {
    setSelectedCategory("all");
  };

  // Get the display text for the current sort
  const getSortDisplayText = () => {
    switch (sort) {
      case "recent":
        return "Most Recent";
      case "name":
        return "Name (A-Z)";
      case "shared":
        return "Most Shared";
      default:
        return "Most Recent";
    }
  };

  return (
    <main className="w-full bg-gray-50">
      <Toaster position="top-right" />

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Header */}
        <header className="mb-8 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h1 className="text-2xl font-medium text-gray-900">Brochure Collection</h1>
            <p className="mt-2 text-sm text-gray-600">
              Explore and share our comprehensive collection of technology solutions
            </p>
          </div>

          {/* Show Create New Brochure button ONLY for Admin users */}
          {userRole === "Admin" && (
            <div className="flex w-full items-center justify-start gap-3 sm:w-auto sm:justify-end">
              <button
                type="button"
                onClick={handleCreate}
                className="inline-flex items-center gap-2 rounded-full bg-green-600 px-4 py-2 text-sm font-medium text-white shadow-sm transition hover:bg-green-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-green-500/30"
              >
                <Plus className="h-4 w-4" />
                Create New Brochure
              </button>
            </div>
          )}
        </header>

        {/* Active Filter Badge */}
        {selectedCategory !== "all" && (
          <div className="mb-4">
            <div className="inline-flex items-center gap-2 rounded-full bg-blue-50 border border-blue-200 px-3 py-1.5">
              <span className="text-sm font-medium text-blue-700">
                Category: {selectedCategory}
              </span>
              <button
                onClick={handleClearFilter}
                className="text-blue-600 hover:text-blue-800 transition"
                aria-label="Clear filter"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}

        {/* Active Technology Badges */}
        {selectedTechnologies.length > 0 && (
          <div className="mb-4 flex flex-wrap gap-2">
            {selectedTechnologies.map((tech) => (
              <div
                key={tech}
                className="inline-flex items-center gap-2 rounded-full bg-blue-50 border border-blue-200 px-3 py-1.5"
              >
                <span className="text-sm font-medium text-blue-700">
                  {tech}
                </span>
                <button
                  onClick={() => removeTechnology(tech)}
                  className="text-blue-600 hover:text-blue-800 transition"
                  aria-label="Remove technology"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        )}

        {/* Controls */}
        <section className="mb-6 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center">
          {/* Search */}
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by brochure name or technology..."
              className="w-full rounded-full border border-gray-200 bg-white py-2.5 pl-9 pr-4 text-sm text-gray-700 shadow-sm placeholder:text-gray-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
            />
          </div>

          {/* Filter by Category */}
          <div className="relative" ref={filterRef}>
            <button
              type="button"
              onClick={() => setIsFilterOpen(!isFilterOpen)}
              className={`inline-flex items-center gap-2 rounded-full border border-gray-200 bg-white px-4 py-2 text-sm font-medium text-gray-700 border-blue-500 shadow-sm transition hover:bg-gray-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-green-500/30`}
            >
              <SlidersHorizontal className="h-4 w-4" />
              Filter
              <ChevronDown
                className={`h-4 w-4 text-gray-400 transition-transform ${isFilterOpen ? "rotate-180" : ""
                  }`}
              />
            </button>

            {isFilterOpen && (
              <div className="absolute right-0 z-50 mt-2 w-64 rounded-lg border border-gray-200 bg-white shadow-lg">
                <div className="p-2">
                  <div className="mb-2 px-3 py-2">
                    <p className="text-xs font-semibold uppercase text-gray-500">
                      Filter by Category
                    </p>
                  </div>

                  <button
                    onClick={() => handleCategorySelect("all")}
                    className={`w-full rounded-md px-3 py-2 text-left text-sm transition ${selectedCategory === "all"
                        ? "bg-blue-50 font-medium text-blue-700"
                        : "text-gray-700 hover:bg-gray-50"
                      }`}
                  >
                    All Categories
                    {selectedCategory === "all" && (
                      <span className="ml-2 text-xs text-blue-600">✓</span>
                    )}
                  </button>

                  <div className="my-2 border-t border-gray-100"></div>

                  <div className="max-h-64 overflow-y-auto">
                    {categories.length > 0 ? (
                      categories.map((category) => (
                        <button
                          key={category.id}
                          onClick={() => handleCategorySelect(category.name)}
                          className={`w-full rounded-md px-3 py-2 text-left text-sm transition ${selectedCategory === category.name
                              ? "bg-blue-50 font-medium text-blue-700"
                              : "text-gray-700 hover:bg-gray-50"
                            }`}
                        >
                          {category.name}
                          {selectedCategory === category.name && (
                            <span className="ml-2 text-xs text-blue-600">✓</span>
                          )}
                        </button>
                      ))
                    ) : (
                      <div className="px-3 py-2 text-sm text-gray-500">
                        No categories available
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Filter by Technology */}
          <div className="relative" ref={techRef}>
            <button
              type="button"
              onClick={() => setIsTechOpen(!isTechOpen)}
              className="inline-flex items-center gap-2 rounded-full border border-gray-200 bg-white px-4 py-2 text-sm font-medium text-gray-700 border-blue-500 shadow-sm transition hover:bg-gray-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-green-500/30"
            >
              <SlidersHorizontal className="h-4 w-4" />
              Technology
              <ChevronDown
                className={`h-4 w-4 text-gray-400 transition-transform ${isTechOpen ? "rotate-180" : ""}`}
              />
            </button>

            {isTechOpen && (
              <div className="absolute right-0 z-50 mt-2 w-64 rounded-lg border border-gray-200 bg-white shadow-lg">
                <div className="p-2">
                  <div className="mb-2 px-3 py-2">
                    <p className="text-xs font-semibold uppercase text-gray-500">
                      Filter by Technology
                    </p>
                  </div>

                  <div className="max-h-64 overflow-y-auto">
                    {uniqueTechnologies.length > 0 ? (
                      uniqueTechnologies.map((tech) => (
                        <label
                          key={tech}
                          className="flex items-center px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 cursor-pointer"
                        >
                          <input
                            type="checkbox"
                            checked={selectedTechnologies.includes(tech)}
                            onChange={() => toggleTechnology(tech)}
                            className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                          />
                          <span className="ml-2">{tech}</span>
                        </label>
                      ))
                    ) : (
                      <div className="px-3 py-2 text-sm text-gray-500">
                        No technologies available
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Sort */}
          <div className="relative" ref={sortRef}>
            <button
              type="button"
              onClick={() => setIsSortOpen(!isSortOpen)}
              className="inline-flex items-center gap-2 rounded-full border border-gray-200 bg-white px-4 py-2 text-sm font-medium text-gray-700 shadow-sm transition hover:bg-gray-50 focus:outline-none border-blue-500 focus-visible:ring-2 focus-visible:ring-green-500/30"
            >
              <ArrowUpDown className="h-4 w-4" />
              {getSortDisplayText()}
              <ChevronDown className={`h-4 w-4 text-gray-400 transition-transform ${isSortOpen ? "rotate-180" : ""}`} />
            </button>

            {/* Sort Dropdown Menu */}
            {isSortOpen && (
              <div className="absolute right-0 z-50 mt-2 w-52 rounded-lg border border-gray-200 bg-white shadow-lg">
                <div className="p-2">
                  <button
                    onClick={() => handleSortSelect("recent")}
                    className={`w-full rounded-md px-3 py-2 text-left text-sm transition ${sort === "recent"
                        ? "bg-blue-50 font-medium text-blue-700"
                        : "text-gray-700 hover:bg-gray-50"
                      }`}
                  >
                    Most Recent
                    {sort === "recent" && (
                      <span className="ml-2 text-xs text-blue-600">✓</span>
                    )}
                  </button>

                  <button
                    onClick={() => handleSortSelect("shared")}
                    className={`w-full rounded-md px-3 py-2 text-left text-sm transition ${sort === "shared"
                        ? "bg-blue-50 font-medium text-blue-700"
                        : "text-gray-700 hover:bg-gray-50"
                      }`}
                  >
                    Most Shared
                    {sort === "shared" && (
                      <span className="ml-2 text-xs text-blue-600">✓</span>
                    )}
                  </button>

                  <button
                    onClick={() => handleSortSelect("name")}
                    className={`w-full rounded-md px-3 py-2 text-left text-sm transition ${sort === "name"
                        ? "bg-blue-50 font-medium text-blue-700"
                        : "text-gray-700 hover:bg-gray-50"
                      }`}
                  >
                    Name (A-Z)
                    {sort === "name" && (
                      <span className="ml-2 text-xs text-blue-600">✓</span>
                    )}
                  </button>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* Loading State */}
        {loading && (
          <div className="flex items-center justify-center py-12">
            <Loader2 className="h-8 w-8 animate-spin text-green-600" />
            <span className="ml-3 text-sm text-gray-600">Loading brochures...</span>
          </div>
        )}

        {/* Error State */}
        {error && !loading && (
          <div className="mt-12 rounded-2xl border border-red-200 bg-red-50 p-8 text-center">
            <p className="text-sm font-medium text-red-800">Error loading data</p>
            <p className="mt-1 text-xs text-red-600">{error}</p>
          </div>
        )}

        {/* Grid */}
        {!loading && !error && (
          <section>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {sortedBrochures.map((b) => (
                <BrochureCard key={b.id} brochure={b} />
              ))}
            </div>

            {sortedBrochures.length === 0 && brochures.length > 0 && (
              <div className="mt-12 rounded-2xl border border-dashed border-gray-200 bg-white p-8 text-center text-sm text-gray-600">
                <p className="text-base font-medium text-gray-900 mb-2">No matching brochures found</p>
                <p className="text-sm text-gray-600">
                  No brochures found with "{selectedCategory}" in their title. Try selecting a different category or clear the filter.
                </p>
              </div>
            )}

            {brochures.length === 0 && (
              <div className="mt-12 rounded-2xl border border-dashed border-gray-200 bg-white p-8 text-center">
                <p className="text-sm font-medium text-gray-900">No brochures available</p>
                {/* Show different message for non-Admin users */}
                {userRole === "Admin" ? (
                  <p className="mt-1 text-xs text-gray-600">Create your first brochure to get started</p>
                ) : (
                  <p className="mt-1 text-xs text-gray-600">Contact your administrator to create brochures</p>
                )}
              </div>
            )}
          </section>
        )}
      </div>
    </main>
  );
}