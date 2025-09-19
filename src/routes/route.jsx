import { lazy, Suspense } from "react";
import { paths, rootPaths } from "../models/data/drwerItems";
import { Outlet, createBrowserRouter } from "react-router-dom";
import ProtectedRoute from "../controllers/middleware/ProtectedRoute";

import LinearLoader from "../views/components/LinearLoader";
import Progress from "@/views/components/ProgressCard"; // Full page loader

const MainLayout = lazy(() => import("../views/layouts/main-layout"));
const AuthLayout = lazy(() => import("../views/layouts/auth-layout"));

const App = lazy(() => import("../App"));

const Dashboard = lazy(() => import("@/views/pages/Dashboard"));
const LoginPage = lazy(() => import('@/views/pages/LoginPage'));
const CoursesPage = lazy(() => import("../views/pages/CoursesPage"));

const CategoriesListPage = lazy(() => import("../views/pages/category/Categories"));
const AddCategories = lazy(() => import("../views/pages/category/AddCategories"));
const EditCategory = lazy(() => import("../views/pages/category/EditCategory"));

const NVQLevel2 = lazy(() => import("../views/pages/NVQLevel2"));
const NVQLevel3 = lazy(() => import("../views/pages/NVQLevel3"));
const NVQLevel4 = lazy(() => import("../views/pages/NVQLevel4"));
const NVQLevel5 = lazy(() => import("../views/pages/NVQLevel5"));
const NVQLevel6 = lazy(() => import("../views/pages/NVQLevel6"));
const NVQLevel7 = lazy(() => import("../views/pages/NVQLevel7"));



export const router = createBrowserRouter([
  {
    element: (
      <Suspense fallback={<Progress />}>
        <App />
      </Suspense>
    ),
    children: [
      {
        path: rootPaths.authRoot,
        element: (
          <Suspense fallback={<Progress />}>
            <AuthLayout />
          </Suspense>
        ),
        children: [
          {
            path: paths.auth.login,
            element: <LoginPage />,
          },
        ],
      },
      {
        path: rootPaths.root,
        element: (
          <Suspense fallback={<Progress />}>
            <MainLayout>
              {/* This inner Suspense is perfect for showing a loader
                  inside the layout while the page content loads. */}
              <Suspense fallback={<LinearLoader />}>
                <Outlet />
              </Suspense>
            </MainLayout>
          </Suspense>
        ),
        children: [
          {
            index: true, // Matches the parent path "/"
            element: <ProtectedRoute><Dashboard /></ProtectedRoute>,
          },
          {
            path: paths.dashboard,
            element: <ProtectedRoute><Dashboard /></ProtectedRoute>,
          },
          {
            path: paths.courses.all,
            element: <ProtectedRoute><CoursesPage /></ProtectedRoute>,
          },
          // cateogories section
          {
            path: paths.category.categories,
            element: <ProtectedRoute><CategoriesListPage /></ProtectedRoute>,
          },
          {
            path: paths.category.new,
            element: <ProtectedRoute><AddCategories /></ProtectedRoute>,
          },
          {
            path: `${paths.category.edit}/:id`,
            element: <ProtectedRoute><EditCategory /></ProtectedRoute>,
          },

          // nvqs section 
          {
            path: paths.nvqs.nvq_level_2,
            element: <ProtectedRoute><NVQLevel2 /></ProtectedRoute>,
          },
          {
            path: paths.nvqs.nvq_level_3,
            element: <ProtectedRoute><NVQLevel3 /></ProtectedRoute>,
          },
          {
            path: paths.nvqs.nvq_level_4,
            element: <ProtectedRoute><NVQLevel4 /></ProtectedRoute>,
          },
          {
            path: paths.nvqs.nvq_level_5,
            element: <ProtectedRoute><NVQLevel5 /></ProtectedRoute>,
          },
          {
            path: paths.nvqs.nvq_level_6,
            element: <ProtectedRoute><NVQLevel6 /></ProtectedRoute>,
          },
          {
            path: paths.nvqs.nvq_level_7,
            element: <ProtectedRoute><NVQLevel7 /></ProtectedRoute>,
          },
        ],
      },
    ],
  },
]);