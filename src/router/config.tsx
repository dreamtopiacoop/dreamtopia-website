import type { RouteObject } from "react-router-dom";
import { Navigate } from "react-router-dom";
import NotFound from "../pages/NotFound";
import Home from "../pages/home/page";
import Corporate from "../pages/corporate/page";
import CorporateCourseDetail from "../pages/corporate/CourseDetailPage";
import Startup from "../pages/startup/page";
import StartupCourseDetail from "../pages/startup/CourseDetailPage";
import Student from "../pages/student/page";
import StudentCourseDetail from "../pages/student/CourseDetailPage";
import Research from "../pages/research/page";
import TraditionalMarket from "../pages/traditional-market/page";
import About from "../pages/about/page";

const routes: RouteObject[] = [
  {
    path: "/",
    element: <Home />,
  },
  {
    path: "/corporate",
    element: <Corporate />,
  },
  {
    path: "/corporate/:slug",
    element: <CorporateCourseDetail />,
  },
  {
    path: "/employment",
    element: <Navigate to="/student" replace />,
  },
  {
    path: "/employment/:slug",
    element: <Navigate to="/student" replace />,
  },
  {
    path: "/startup",
    element: <Startup />,
  },
  {
    path: "/startup/:slug",
    element: <StartupCourseDetail />,
  },
  {
    path: "/student",
    element: <Student />,
  },
  {
    path: "/student/:slug",
    element: <StudentCourseDetail />,
  },
  {
    path: "/research",
    element: <Research />,
  },
  {
    path: "/traditional-market",
    element: <TraditionalMarket />,
  },
  {
    path: "/traditional-market/:slug",
    element: <Navigate to="/traditional-market" replace />,
  },
  {
    path: "/about",
    element: <About />,
  },
  {
    path: "/instructors",
    element: <Navigate to="/about#instructors" replace />,
  },
  {
    path: "*",
    element: <NotFound />,
  },
];

export default routes;