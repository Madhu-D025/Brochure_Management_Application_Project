// import React, { useState } from 'react';
// import "./App.css";
// import { BrowserRouter as Router } from 'react-router-dom';

// import Header from './components/layout/header';
// import Sidebar from './components/layout/sidebar';

// import AppRoutes from './approutes';

// const App = () => {
//   const [isSidebarOpen, setIsSidebarOpen] = useState(false);

//   const toggleSidebar = () => {
//     setIsSidebarOpen(!isSidebarOpen);
//   };

//   return (
//     <Router>
//       <div className="flex flex-col h-screen bg-gray-100">
//         <Header toggleSidebar={toggleSidebar} />
//         <div className="flex flex-1 overflow-hidden">
//         <Sidebar isSidebarOpen={isSidebarOpen} toggleSidebar={toggleSidebar} />
//           <AppRoutes />
//         </div>
//       </div>
//     </Router>
//   );
// };

// export default App;


import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, useLocation } from 'react-router-dom';
import "./App.css";

import Header from './components/layout/header';
import Sidebar from './components/layout/sidebar';
import AppRoutes from './approutes';

const App = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isFullPageLayout, setIsFullPageLayout] = useState(false);
  const location = useLocation();

  const fullPageLayoutRoutes = ['/'];

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  useEffect(() => {
    const isFullPage = fullPageLayoutRoutes.includes(location.pathname);
    setIsFullPageLayout(isFullPage);
  }, [location.pathname]);

  return (
    <div className="flex flex-col h-screen bg-gray-100">
      {isFullPageLayout ? (
        <AppRoutes />
      ) : (
        <>
          <Header toggleSidebar={toggleSidebar} />
          <div className="flex flex-1 overflow-hidden">
            {/* <Sidebar isSidebarOpen={isSidebarOpen} toggleSidebar={toggleSidebar} /> */}
            <main className="flex-1 overflow-y-auto">
              <AppRoutes />
            </main>
          </div>
        </>
      )}
    </div>
  );
};

// Wrap App with Router to ensure useLocation works
const AppWithRouter = () => (
  <Router>
    <App />
  </Router>
);

export default AppWithRouter;