import {
  FiHome,
  FiBookOpen,
  FiList,
  FiClock,
  FiUser,
  FiUsers,
  FiBarChart2,
  FiSettings,
  FiLogOut,
  FiLock,
} from "react-icons/fi";

// Centralized path definitions
export const rootPaths = {
  root: "/",
  pagesRoot: "pages",
  authRoot: "authentication",
  errorRoot: "error",
};

export const paths = {
  auth: {
    login: `/${rootPaths.authRoot}/login`,
    signup: `/${rootPaths.authRoot}/sign-up`,
  },
  dashboard: "/dashboard",
  categories: "/categories",
  courses: {
    all: "/courses",
    create: "/courses/create",
    my: "/courses/my",
  },
  slots: {
    view: "/slots",
    book: "/slots/book",
  },
  students: "/students",
  instructors: "/instructors",
  reports: "/reports",
  settings: "/settings",
  logout: "/logout",
};

// Drawer menu configuration
export const drawerItems = [
  {
    id: 1,
    icon: FiHome,
    title: "Dashboard",
    path: paths.dashboard,
    collapsible: false,
    active: true,
  },
  {
    id: 2,
    icon: FiList,
    title: "Categories",
    path: paths.categories,
    collapsible: false,
    active: true,
  },
  {
    id: 3,
    icon: FiLock,
    title: "Authentication",
    active: true,
    collapsible: true,
    subList: [
      { id: 31, title: "Login", path: paths.auth.login, active: true },
      { id: 32, title: "Sign Up", path: paths.auth.signup, active: true },
    ],
  },
  {
    id: 4,
    icon: FiBookOpen,
    title: "Courses",
    collapsible: true,
    active: true,
    subList: [
      { id: 41, title: "All Courses", path: paths.courses.all, active: true },
      { id: 42, title: "Create Course", path: paths.courses.create, active: true },
      { id: 43, title: "My Courses", path: paths.courses.my, active: true },
    ],
  },
  {
    id: 5,
    icon: FiClock,
    title: "Slots",
    collapsible: true,
    subList: [
      { id: 51, title: "View Slots", path: paths.slots.view, active: true },
      { id: 52, title: "Book Slot", path: paths.slots.book, active: true },
    ],
  },
  {
    id: 6,
    icon: FiUsers,
    title: "Students",
    path: paths.students,
    collapsible: false,
  },
  {
    id: 7,
    icon: FiUser,
    title: "Instructors",
    path: paths.instructors,
    collapsible: false,
  },
  {
    id: 8,
    icon: FiBarChart2,
    title: "Reports",
    path: paths.reports,
    collapsible: false,
  },
  {
    id: 9,
    icon: FiSettings,
    title: "Settings",
    path: paths.settings,
    collapsible: false,
  },
  {
    id: 10,
    icon: FiLogOut,
    title: "Logout",
    path: paths.logout,
    collapsible: false,
  },
];
