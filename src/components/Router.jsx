import { createBrowserRouter, RouterProvider } from "react-router-dom"
import AppLayout from "./Layouts/AppLayout"
import AuthLayout from "./AuthLayout/AuthLayout"
import Home from "./Pages/Home"
import Solutions from "./Pages/Solutions"
import Industries from "./Pages/Industries"
import HowItWorks from "./Pages/HowItWorks"
import AboutUs from "./Pages/AboutUs"
import Contact from "./Pages/Contact"
import RequestOnboarding from "./Pages/RequestOnboarding"
import PrivacyPolicy from "./Pages/PrivacyPolicy"
import TermsConditions from "./Pages/TermsConditions"
import ErrorPage from "./Pages/ErrorPage"
import Login from "./Auth/Login"
import Register from "./Auth/Register"
import ForgotPassword from "./Auth/ForgotPassword"
import ResetPassword from "./Auth/ResetPassword"
import Otp from "./Auth/Otp"
import VerifyEmail from "./Auth/VerifyEmail"
import ChangePassword from "./Auth/ChangePassword"
import DispatchLayout from "./DashboardLayout/DispatchLayout"
import DashboardHome from "./DashboardPages/DashboardHome"
import FuelProcurement from "./DashboardPages/FuelProcurement"
import ReviewOrder from "./DashboardPages/ReviewOrder"
import CompletePayment from "./DashboardPages/CompletePayment"
import OrderHistory from "./DashboardPages/OrderHistory"
import OrderTracking from "./DashboardPages/OrderTracking"
import MyOrder from "./DashboardPages/MyOrder"
import AccountSetting from "./DashboardPages/AccountSetting"
import Notification from "./DashboardPages/Notification"
import OrderConfirmed from "./DashboardPages/OrderConfirmed"
import ProductDetails from "./DashboardPages/ProductDetails"
import HelpSupport from "./DashboardPages/HelpSupport"
import DeliveryLocations from "./DashboardPages/DeliveryLocations"
import LoaderPage from "./Pages/LoaderPage"


const router = createBrowserRouter([
  {
    path: "/",
    element: <AppLayout />,
    errorElement: <ErrorPage />,
    children: [
      {
        path: "",
        element: <Home />,
      },
      {
        path: "/solutions",
        element: <Solutions />,
      },
      {
        path: "/industries",
        element: <Industries />,
      },
      {
        path: "/how-it-works",
        element: <HowItWorks />,
      },
      {
        path: "/about-us",
        element: <AboutUs />,
      },
      {
        path: "/loader",
        element: <LoaderPage />,
      },
      {
        path: "/contact",
        element: <Contact />,
      },
      {
        path: "/request-onboarding",
        element: <RequestOnboarding />,
      },
      {
        path: "/privacy-policy",
        element: <PrivacyPolicy />,
      },
      {
        path: "/terms-and-conditions",
        element: <TermsConditions />,
      },
    ],
  },
  {
    element: <AuthLayout />,
    children: [
      {
        path: "/login",
        element: <Login />,
      },
      {
        path: "/register",
        element: <Register />,
      },
      {
        path: "/forgot-password",
        element: <ForgotPassword />,
      },
      {
        path: "/reset-password",
        element: <ResetPassword />,
      },
      {
        path: "/otp",
        element: <Otp />,
      },
      {
        path: "/verify-email",
        element: <VerifyEmail />,
      },
      {
        path: "/change-password",
        element: <ChangePassword />,
      },
    ],
  },


{
  path: "/dispatch",
  element: <DispatchLayout />,
  children: [
    {
      path: "",
      element: <DashboardHome />,
    },
    {
      path: "fuel-procurement",
      element: <FuelProcurement />,
    },
    {
      path: "review-order",
      element: <ReviewOrder />,
    },
    {
      path: "complete-payment",
      element: <CompletePayment />,
    },
    {
      path: "order-history",
      element: <OrderHistory />,
    },
    {
      path: "order-tracking",
      element: <OrderTracking />,
    },
    {
      path: "my-orders",
      element: <MyOrder />,
    },
    {
      path: "account-settings",
      element: <AccountSetting />,
    },
    {
      path: "notifications",
      element: <Notification />,
    },
    {
      path: "order-confirmed",
      element: <OrderConfirmed />,
    },
    {
      path: "product-details",
      element: <ProductDetails />,
    },
    {
      path: "help-support",
      element: <HelpSupport />,
    },
    {
      path: "delivery-locations",
      element: <DeliveryLocations />,
    },
  

  ],
},

])

function Router() {
  return <RouterProvider router={router} />
}

export default Router
