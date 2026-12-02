
// import { BrowserRouter } from "react-router-dom";
// import "./App.css";

// import Navbar from "./components/layout/Navbar.jsx";
// import Footer from "./components/layout/Footer.jsx";
// import AppRoutes from "./routes/AppRoutes.jsx";

// function App() {
//     return (
//         <BrowserRouter>
//             <Navbar />

//             <AppRoutes />

//             <Footer />
//         </BrowserRouter>
//     );
// }

// export default App;


import { BrowserRouter, useLocation } from "react-router-dom";
import "./App.css";

import Navbar from "./components/layout/Navbar.jsx";
import Footer from "./components/layout/Footer.jsx";
import AppRoutes from "./routes/AppRoutes.jsx";

function AppLayout() {
  const location = useLocation();

  // Check if the current page is a dashboard
  const isDashboard = location.pathname.startsWith("/dashboard");

  return (
    <>
      {!isDashboard && <Navbar />}

      <AppRoutes />

      {!isDashboard && <Footer />}
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppLayout />
    </BrowserRouter>
  );
}

export default App;