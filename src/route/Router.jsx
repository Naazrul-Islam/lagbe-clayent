import { createBrowserRouter } from "react-router";
import Home from "../layout/home";
import Auth from "../component/auth/Auth";
import Register from "../component/auth/Register";
import AuthComponent from "../component/auth/AuthComponent";
import ServicesPage from "../component/ServicesPage";
import AboutUs from "../component/AboutUs";
import ContactPage from "../component/ContactPage";
// import AuthComponent from "../component/auth/AuthComponent";
// import AuthComponent from "../component/auth/AuthComponent";


const router = createBrowserRouter([
  {
    path: "/",
    element: <Home></Home>
  },
  {
    path: "/auth",
    element: <Auth></Auth>,
    children: [
      
      {
    path: "/auth/register",
    element: <Register></Register>
  },
  {
    path: "/auth",
    element: <AuthComponent></AuthComponent>
  }
    ]
  },
  {
    path: "/services",
    element: <ServicesPage></ServicesPage>
  },
  {
    path: "/about",
    element: <AboutUs></AboutUs>
  },
  {
    path: "/contact",
    element: <ContactPage></ContactPage>
  }
  
]);
export default router;