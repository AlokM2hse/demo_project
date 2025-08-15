import { lazy, Suspense } from "react";
import { paths, rootPaths } from "../models/data/drwerItems";
import { Outlet } from "react-router-dom";
import { createBrowserRouter } from "react-router-dom";
const  MainLayout = lazy(()=>import("../views/layouts/main-layout")) ;
const Dashboard = lazy(() => import("@/views/pages/Dashboard"));
const App = lazy(()=>import("../App"));
const Progress = lazy(() => import("@/views/components/ProgressCard"));

export const router = createBrowserRouter([
  {
    element: (
      <Suspense fallback={<Progress />}>
        <App />
      </Suspense>
    ),
    children: [
      {
        path: rootPaths.root,
        element: (
          <MainLayout>
            <Suspense>
              <Outlet />
            </Suspense>
          </MainLayout>
        ),
        children: [
          {
            index: true,
            element: <Dashboard />,
          },
          {
            path: paths.dashboard,
            element: <Dashboard />,
          },
        ],
      },
    ],
  },
]);
