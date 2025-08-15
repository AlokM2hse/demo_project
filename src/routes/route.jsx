import { lazy, Suspense } from "react";
import { paths, rootPaths } from "../models/data/drwerItems";
import { Outlet } from "react-router-dom";
import { createBrowserRouter } from "react-router-dom";
import ProtectedRoute from "../controllers/middleware/ProtectedRoute";
import LinearLoader from "../views/components/LinearLoader";
const MainLayout = lazy(() => import("../views/layouts/main-layout"));
const Dashboard = lazy(() => import("@/views/pages/Dashboard"));
const App = lazy(() => import("../App"));
const Progress = lazy(() => import("@/views/components/ProgressCard"));
const AuthLayout = lazy(() => import("../views/layouts/auth-layout"));
const LoginPage = lazy(() => import('@/views/pages/LoginPage'));
const CoursesPage = lazy(()=>import("../views/pages/CoursesPage")) ;
const CategoriesPage = lazy(()=>import("../views/pages/CategoriesPage")) ;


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
          <MainLayout>
            <Suspense fallback={<LinearLoader />}>
              <Outlet />
            </Suspense>
          </MainLayout>
        ),
        children: [
          {
            index: true,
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
          {
            path: paths.categories,
            element: <ProtectedRoute><CategoriesPage /></ProtectedRoute>,
          },
        ],
      },
    ],
  },
]);
