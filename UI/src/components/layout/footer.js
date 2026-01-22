// import React from 'react';

// const Footer = () => {
//   return (
//     <footer className="bg-gray-800 text-white py-8" style={{ backgroundColor: '#2c3e50' }}>
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         <div className="flex flex-col md:flex-row justify-between items-start">
//           <div className="mb-8 md:mb-0 md:w-1/3">
//             <div className="flex items-center mb-4">
//             <img
//               className="h-8 w-8"
//               src="/aeroTripsyWhiteLogo.svg"
//               alt="Aero Trips Logo"
//             />
//             <span className="ml-2 text-lg ">AERO TRIPSY</span>
//             </div>
//             <p className="text-sm text-gray-400 mb-6">
//               Join us today and take your travel business to new heights!
//             </p>
//             <div className="flex items-center mb-6 space-x-2"> {/* Added space-x-2 for gap */}
//               <input
//                 type="email"
//                 placeholder="your email address"
//                 className="p-2 rounded-l-md border border-gray-600 text-black w-2/3"
//               />
//               <button className="bg-orange-500 text-white px-4 py-2 rounded-r-md hover:bg-orange-600">
//                 Subscribe
//               </button>
//             </div>
//             <div className="flex space-x-4">
//               <a href="#" className="text-gray-400 hover:text-white">
//                 <i className="fab fa-facebook-f text-lg"></i>
//               </a>
//               <a href="#" className="text-gray-400 hover:text-white">
//                 <i className="fab fa-twitter text-lg"></i>
//               </a>
//               <a href="#" className="text-gray-400 hover:text-white">
//                 <i className="fab fa-instagram text-lg"></i>
//               </a>
//             </div>
//           </div>

//           {/* Quick Links (Middle Column) */}
//           <div className="mb-8 md:mb-0 md:w-1/3">
//             <h3 className="text-lg font-semibold mb-4 text-white">Quick Links</h3>
//             <ul className="space-y-2">
//               <li><a href="#" className="text-gray-400 hover:text-white">About Us</a></li>
//               <li><a href="#" className="text-gray-400 hover:text-white">Solutions</a></li>
//               <li><a href="#" className="text-gray-400 hover:text-white">Testimonials</a></li>
//               <li><a href="#" className="text-gray-400 hover:text-white">Career</a></li>
//               <li><a href="#" className="text-gray-400 hover:text-white">Blog</a></li>
//             </ul>
//           </div>

//           {/* Contact Section (Right Column) */}
//           <div className="md:w-1/3">
//             <h3 className="text-lg font-semibold mb-4 text-white">Contact</h3>
//             <button className="bg-blue-500 text-white px-4 py-2 mb-4 rounded-md hover:bg-blue-600">
//             <a href="mailto:info@areotripsy.com" className="hover:text-white">
//                 info@areotripsy.com
//               </a>
//             </button>
//             <p className="text-gray-400 mb-4">
//               <a href="tel:+917564537897" className="hover:text-white">
//                 +91 7564537897
//               </a>
//             </p>

//           </div>
//         </div>
//         <div className="mt-8 text-center text-gray-400 text-sm">
//           <p>© 2025 Aero Tripsy. All rights reserved.</p>
//         </div>
//       </div>
//     </footer>
//   );
// };

// export default Footer;

// import React from "react";
// import bodyImage from "../../assets/images/footer/footer.svg";

// const Footer = () => {
//   return (
//     <div
//       className="bg-cover bg-center text-white px-6 py-10 md:py-20 lg:px-10"
//       style={{ backgroundImage: `url(${bodyImage})` }}
//     >
//       <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10">
//         {/* Left Section */}
//         <div className="text-left">
//           <div className="flex items-center mb-4">
//             <img
//               className="h-8 w-8"
//               src="/aeroTripsyWhiteLogo.svg"
//               alt="Aero Trips Logo"
//             />
//             <span className="ml-2 text-lg">AERO TRIPSY</span>
//           </div>

//           <h1 className="text-3xl md:text-4xl font-bold leading-tight">
//             Join us today and take your travel business to new heights!
//           </h1>

//           <div className="mt-6 flex flex-col sm:flex-row items-start sm:items-center gap-4">
//             <input
//               type="email"
//               placeholder="your email address"
//               className="w-full sm:w-auto px-4 py-2 text-black rounded"
//             />
//             <button className="bg-orange-500 hover:bg-orange-600 text-white px-5 py-2 rounded">
//               Subscribe
//             </button>
//           </div>

//           <div className="mt-6 flex items-center gap-6">
//             <div className="flex items-center gap-2">
//               <span>Facebook</span>
//             </div>
//             <div className="flex items-center gap-2">
//               <span>Twitter</span>
//             </div>
//             <div className="flex items-center gap-2">
//               <span>Instagram</span>
//             </div>
//           </div>
//         </div>

//         {/* Middle Section */}
//         <div className="text-center">
//           <h2 className="text-xl font-semibold mb-4">Quick links</h2>
//           <ul className="grid grid-cols-2 gap-x-10 gap-y-2 justify-items-center">
//             <li>
//               <a href="/" className="hover:underline cursor-pointer">
//                 Home
//               </a>
//             </li>
//             <li>
//               <a href="/gallery" className="hover:underline cursor-pointer">
//                 Gallery
//               </a>
//             </li>
//             <li>
//               <a href="/about" className="hover:underline cursor-pointer">
//                 About Us
//               </a>
//             </li>
//             <li>
//               <a href="/events" className="hover:underline cursor-pointer">
//                 Events
//               </a>
//             </li>
//             <li>
//               <a href="/services" className="hover:underline cursor-pointer">
//                 Services
//               </a>
//             </li>
//             <li>
//               <a href="/faq" className="hover:underline cursor-pointer">
//                 FAQs
//               </a>
//             </li>
//             <li>
//               <a href="/contact" className="hover:underline cursor-pointer">
//                 Contact Us
//               </a>
//             </li>
//             <li>
//               <a
//                 href="login"
//                 className="hover:underline cursor-pointer"
//               >
//                 Vendor Login
//               </a>
//             </li>
//             <li></li>
//             <li>
//               <a
//                 href="/register"
//                 className="hover:underline cursor-pointer"
//               >
//                 Vendor Register
//               </a>
//             </li>
//           </ul>
//         </div>

//         {/* Right Section */}
//         <div className="text-center">
//           <h2 className="text-xl font-semibold mb-4">Contact</h2>
//           <div className="mb-2 bg-blue-500 text-white px-3 py-2 rounded inline-block">
//             info@aerotripsy.com
//           </div>
//           <div className="text-lg mt-2">+91 7645364789</div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Footer;


import React from "react";
import bodyImage from "../../assets/images/footer/footer.svg";

const Footer = () => {
  return (
    <div
      className="bg-cover bg-center text-white px-4 py-8 sm:px-6 sm:py-12 md:py-16 lg:px-10"
      style={{ backgroundImage: `url(${bodyImage})` }}
    >
      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
        {/* Left Section */}
        <div className="text-left">
          <div className="flex items-center mb-4">
            <img
              className="h-8 w-8"
              src="/aeroTripsyWhiteLogo.svg"
              alt="Aero Trips Logo"
            />
            <span className="ml-2 text-base font-semibold">AERO TRIPSY</span>
          </div>

          <h1 className="text-[25px] font-semibold md:text-[35px]  leading-tight">
            Join us today and take your <br /> travel business to new heights!
          </h1>

          <div className="mt-6 flex flex-col sm:flex-row items-start sm:items-center gap-4">
            <input
              type="email"
              placeholder="Your email address"
              className="w-full sm:w-auto px-4 py-2 text-black rounded focus:outline-none focus:ring-2 focus:ring-orange-500"
            />
            <button className="bg-orange-500 hover:bg-orange-600 text-white px-5 py-2 rounded transition">
              Subscribe
            </button>
          </div>

          <div className="mt-6 flex items-center gap-6">
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer">
              <i className="fa fa-facebook-square text-xl hover:text-orange-500 transition mr-2"></i> Facebook
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer">
              <i className="fa fa-twitter-square text-xl hover:text-orange-500 transition mr-2"></i> Twitter
            </a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">
              <i className="fa fa-instagram text-xl hover:text-orange-500 transition mr-2"></i> Instagram
            </a>
          </div>
        </div>

        {/* Middle Section */}
        <div className="text-center">
          <h2 className="text-xl font-semibold mb-4">Quick Links</h2>
          <ul className="grid grid-cols-2 gap-x-4 gap-y-2 justify-items-center">
            <li>
              <a href="/" className="hover:underline cursor-pointer">
                Home
              </a>
            </li>
            <li>
              <a href="/gallery" className="hover:underline cursor-pointer">
                Gallery
              </a>
            </li>
            <li>
              <a href="/about" className="hover:underline cursor-pointer">
                About Us
              </a>
            </li>
            <li>
              <a href="/events" className="hover:underline cursor-pointer">
                Events
              </a>
            </li>
            <li>
              <a href="/services" className="hover:underline cursor-pointer">
                Services
              </a>
            </li>
            <li>
              <a href="/faq" className="hover:underline cursor-pointer">
                FAQs
              </a>
            </li>
            <li>
              <a href="/contact" className="hover:underline cursor-pointer">
                Contact Us
              </a>
            </li>
            <li>
              <a href="/login" className="hover:underline cursor-pointer">
                Vendor Login
              </a>
            </li>
            <li></li>
            <li>
              <a href="/register" className="hover:underline cursor-pointer">
                Vendor Register
              </a>
            </li>
          </ul>
        </div>

        {/* Right Section */}
        <div className="text-center">
          <h2 className="text-xl font-semibold mb-4">Contact</h2>
          <div className="mb-2 bg-blue-500 text-white px-3 py-2 rounded inline-block">
            info@aerotripsy.com
          </div>
          <div className="text-lg mt-2">+91 7645364789</div>
        </div>
      </div>
    </div>
  );
};

export default Footer;
