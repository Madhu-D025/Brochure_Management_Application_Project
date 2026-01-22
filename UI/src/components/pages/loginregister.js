// import { useState, useRef } from "react";
// import { useNavigate } from "react-router-dom";
// import { useDispatch } from "react-redux";
// import axios from "axios";
// import { toast } from "react-toastify";
// import { Mail, Lock, Eye, EyeOff, FileText } from "lucide-react";
// import { setUserPersonalInformation } from "../../reduxStorage/personalInformation";
// import { removeExtraSpaces } from "../../common/textOperations";
// import config from "../../services/config";

// const LoginRegister = () => {
//   const navigate = useNavigate();
//   const dispatch = useDispatch();

//   const inputEmailRef = useRef(null);
//   const inputPasswordRef = useRef(null);

//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [showPassword, setShowPassword] = useState(false);
//   const [isLoaderActive, setIsLoaderActive] = useState(false);

//   // ✅ Input validation
//   const validateInputs = () => {
//     const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
//     if (!removeExtraSpaces(email)) {
//       toast.error("Please enter your email address.");
//       inputEmailRef.current?.focus();
//       return false;
//     }
//     if (!emailRegex.test(email)) {
//       toast.error("Please enter a valid email address.");
//       inputEmailRef.current?.focus();
//       return false;
//     }
//     if (!password) {
//       toast.error("Please enter your password.");
//       inputPasswordRef.current?.focus();
//       return false;
//     }
//     return true;
//   };

//   // ✅ Login Logic using API
//   const handleLogin = async (e) => {
//     e.preventDefault();
//     if (!validateInputs()) return;

//     setIsLoaderActive(true);
//     try {
//       const response = await axios.post(
//         `${config.API_URL}AuthController/token`,
//         {
//           emailId: email,
//           password: password,
//           clientId: "bmApp",
//         },
//         {
//           headers: {
//             "Content-Type": "application/json",
//             Accept: "*/*",
//           },
//         }
//       );

//       if (response.status === 200 && response.data.success === "success") {
//         const userData = response.data.data;
//         toast.success(response.data.message);

//         localStorage.setItem("user_id", userData.userID);
//         localStorage.setItem("isDomsUserAuthenticated", "true");

//         dispatch(
//           setUserPersonalInformation({
//             userID: userData.userID,
//             userName: userData.userName,
//             userRole: userData.userRole,
//             displayName: userData.displayName,
//             emailAddress: userData.emailAddress,
//             menuItemNames: userData.menuItemNames,
//             token: userData.token,
//             profilePic: userData.profilePic,
//             firstName: userData.firstName,
//             lastName: userData.lastName,
//             clientId: "",
//             department: userData.accountGroup,
//           })
//         );

//         const redirectRoute =
//           userData.menuItemNames?.[0]?.appRoute || "/dashboard";

//         setTimeout(() => {
//           navigate(redirectRoute);
//           setIsLoaderActive(false);
//         }, 800);
//       } else {
//         toast.error(response.data.message);
//         setIsLoaderActive(false);
//       }
//     } catch (err) {
//       console.error(err);
//       toast.error("Oops! Something went wrong. Please try again later.");
//       setIsLoaderActive(false);
//     }
//   };

//   return (
//     <div className="h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-white to-blue-50">
//       {/* Login Card */}
//       <div className="w-full max-w-sm sm:max-w-md bg-white rounded-2xl p-6 sm:p-8 shadow-[0_20px_60px_rgba(59,130,246,0.15)] ring-1 ring-black/5">
//         {/* App Icon */}
//         <div className="flex justify-center mb-6">
//           <div className="h-14 w-14 sm:h-16 sm:w-16 rounded-xl bg-gradient-to-br from-blue-500 to-blue-600 shadow-lg flex items-center justify-center">
//             <FileText className="h-7 w-7 sm:h-8 sm:w-8 text-white" />
//           </div>
//         </div>

//         {/* Title */}
//         <div className="text-center mb-5">
//           <h1 className="text-2xl font-bold text-gray-900">Brochure Manager</h1>
//           <p className="mt-1 text-sm text-gray-500">Sign in to your account</p>
//         </div>

//         {/* Form */}
//         <form onSubmit={handleLogin} className="space-y-5">
//           {/* Email */}
//           <div>
//             <label htmlFor="email" className="mb-2 block text-sm font-medium text-gray-700">
//               Email
//             </label>
//             <div className="relative">
//               <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
//                 <Mail className="h-5 w-5 text-gray-400" />
//               </div>
//               <input
//                 ref={inputEmailRef}
//                 id="email"
//                 type="email"
//                 value={email}
//                 onChange={(e) => setEmail(e.target.value)}
//                 placeholder="john.doe@company.com"
//                 className="w-full rounded-full border border-gray-200 bg-gray-50 pl-10 pr-4 py-2.5 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
//               />
//             </div>
//           </div>

//           {/* Password */}
//           <div>
//             <label htmlFor="password" className="mb-2 block text-sm font-medium text-gray-700">
//               Password
//             </label>
//             <div className="relative">
//               <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
//                 <Lock className="h-5 w-5 text-gray-400" />
//               </div>
//               <input
//                 ref={inputPasswordRef}
//                 id="password"
//                 type={showPassword ? "text" : "password"}
//                 value={password}
//                 onChange={(e) => setPassword(e.target.value)}
//                 placeholder="••••••••"
//                 className="w-full rounded-full border border-gray-200 bg-gray-50 pl-10 pr-10 py-2.5 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
//               />
//               <button
//                 type="button"
//                 onClick={() => setShowPassword((s) => !s)}
//                 className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-600"
//               >
//                 {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
//               </button>
//             </div>
//           </div>

//           {/* Submit */}
//           <button
//             type="submit"
//             disabled={isLoaderActive}
//             className="w-full rounded-full bg-blue-500 text-white py-2.5 font-semibold shadow-md hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-1 transition"
//           >
//             {isLoaderActive ? "Please wait..." : "Sign In"}
//           </button>
//         </form>

//         <p className="mt-4 text-center text-xs text-gray-500">
//           © {new Date().getFullYear()} Brochure Manager
//         </p>
//       </div>
//     </div>
//   );
// };

// export default LoginRegister;

// login
import { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import axios from "axios";
import toast, { Toaster } from "react-hot-toast"
import { Mail, Lock, Eye, EyeOff, FileText } from "lucide-react";
import { setUserPersonalInformation } from "../../reduxStorage/personalInformation";
import { removeExtraSpaces } from "../../common/textOperations";
import config from "../../services/config";
import companyLogo from "../../assets/images/login/Group 777395.png";

const LoginRegister = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const inputEmailRef = useRef(null);
  const inputPasswordRef = useRef(null);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoaderActive, setIsLoaderActive] = useState(false);

  // ✅ Input validation with trimming
  const validateInputs = () => {
    const trimmedEmail = removeExtraSpaces(email)?.trim();
    const trimmedPassword = removeExtraSpaces(password)?.trim();

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!trimmedEmail) {
      toast.error("Please enter your email address.");
      inputEmailRef.current?.focus();
      return false;
    }
    if (!emailRegex.test(trimmedEmail)) {
      toast.error("Please enter a valid email address.");
      inputEmailRef.current?.focus();
      return false;
    }
    if (!trimmedPassword) {
      toast.error("Please enter your password.");
      inputPasswordRef.current?.focus();
      return false;
    }
    // Update state with trimmed values for submit
    setEmail(trimmedEmail);
    setPassword(trimmedPassword);
    return true;
  };

  // ✅ Login Logic using API
  const handleLogin = async (e) => {
    e.preventDefault();
    if (!validateInputs()) return;

    setIsLoaderActive(true);
    try {
      const response = await axios.post(
        `${config.API_URL}AuthController/token`,
        {
          emailId: email,
          password: password,
          clientId: "bmApp",
        },
        {
          headers: {
            "Content-Type": "application/json",
            Accept: "*/*",
          },
        }
      );

      if (response.status === 200 && response.data.success === "success") {
        const userData = response.data.data;
        toast.success(response.data.message);
        // debugger;
        localStorage.setItem("user_id", userData.userID);
        localStorage.setItem("RoleName", userData.userRole);
        localStorage.setItem("user_email", userData.emailAddress);
        localStorage.setItem("isDomsUserAuthenticated", "true");

        dispatch(
          setUserPersonalInformation({
            userID: userData.userID,
            userName: userData.userName,
            userRole: userData.userRole,
            displayName: userData.displayName,
            emailAddress: userData.emailAddress,
            menuItemNames: userData.menuItemNames,
            token: userData.token,
            profilePic: userData.profilePic,
            firstName: userData.firstName,
            lastName: userData.lastName,
            clientId: "bmApp", // Keep consistent with API payload
            department: userData.accountGroup,
          })
        );

        const redirectRoute = userData.menuItemNames?.[0]?.appRoute || "/dashboard";
        navigate(redirectRoute, { replace: true }); // Replace history entry for cleaner back nav
      } else if (response.status === 200 && response.data.success === "error") {
        toast.error(response.data.message);
      } else {
        toast.error(response.data.message || "Login failed. Please try again.");
      }
    } catch (err) {
      console.error(err);
      if (err.response?.status === 401) {
        toast.error("Invalid credentials. Please check your email and password.");
      } else if (err.code === "ERR_NETWORK") {
        toast.error("Network error. Please check your connection.");
      } else {
        toast.error("Oops! Something went wrong. Please try again later.");
      }
    } finally {
      setIsLoaderActive(false);
    }
  };

  return (

    <div className="h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-white to-blue-50">
      {/* Login Card */}
      <Toaster position="top-right" />
      <div className="w-full max-w-sm sm:max-w-md bg-white rounded-2xl p-6 sm:p-8 shadow-[0_20px_60px_rgba(59,130,246,0.15)] ring-1 ring-black/5">
        {/* App Icon */}
        <div className="flex justify-center mb-6">
          <div className="flex items-center justify-center overflow-hidden">
            <img
              src={companyLogo}
              alt="Company Logo"
              className="h-18 w-18 sm:h-22 sm:w-22 object-contain"
            />
          </div>
        </div>


        {/* Title */}
        <div className="text-center mb-5">
          <h1 className="text-base text-black-900">Brochure Manager</h1>
          <p className="mt-1 text-sm text-gray-500">Sign in to manage and share brochures</p>
        </div>

        {/* Form */}
        <form onSubmit={handleLogin} className="space-y-5">
          {/* Email */}
          <div>
            <label htmlFor="email" className="mb-2 block text-sm font-medium text-gray-700">
              Email
            </label>
            <div className="relative">
              <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                <Mail className="h-5 w-5 text-gray-400" />
              </div>
              <input
                ref={inputEmailRef}
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="john.doe@company.com"
                className="w-full rounded-full border border-gray-200 bg-gray-50 pl-10 pr-4 py-2.5 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
              />
            </div>
          </div>

          {/* Password */}
          <div>
            <label htmlFor="password" className="mb-2 block text-sm font-medium text-gray-700">
              Password
            </label>
            <div className="relative">
              <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                <Lock className="h-5 w-5 text-gray-400" />
              </div>
              <input
                ref={inputPasswordRef}
                id="password"
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full rounded-full border border-gray-200 bg-gray-50 pl-10 pr-10 py-2.5 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                aria-describedby={showPassword ? "password-visible" : "password-hidden"}
              />
              <button
                type="button"
                onClick={() => setShowPassword((s) => !s)}
                className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-600"
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
              </button>
            </div>
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={isLoaderActive}
            className="w-full rounded-full bg-blue-500 text-white py-2.5 font-semibold shadow-md hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-1 transition disabled:opacity-50"
          >
            {isLoaderActive ? "Please wait..." : "Sign In"}
          </button>
        </form>

        <p className="mt-4 text-center text-sm text-gray-500">
          Demo: Use any email and password to login

          {/* © {new Date().getFullYear()} Brochure Manager */}
        </p>
      </div>
    </div>
  );
};

export default LoginRegister;


