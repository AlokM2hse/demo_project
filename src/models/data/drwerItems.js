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
  FiAward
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
  category: {
    categories:"/categories",
    new:"/categories/new",
    edit:"/categories/edit"
  },
  nvqs: {
    nvq:"/nvqs",
    nvq_level_2: "/nvqs/nvq-level-2",
    nvq_level_3: "/nvqs/nvq-level-3",
    nvq_level_4: "/nvqs/nvq-level-4",
    nvq_level_5: "/nvqs/nvq-level-5",
    nvq_level_6: "/nvqs/nvq-level-6",
    nvq_level_7: "/nvqs/nvq-level-7",
  },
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
    title: "Category",
    collapsible: true,
    active: true,
    subList: [
      { id: 41, title: "Categories", path: paths.category.categories, active: true },
      { id: 42, title: "Add Category", path: paths.category.new, active: true },
    ],
  },
  // {
  //   id: 3,
  //   icon: FiLock,
  //   title: "Authentication",
  //   active: true,
  //   collapsible: true,
  //   subList: [
  //     { id: 31, title: "Login", path: paths.auth.login, active: true },
  //     { id: 32, title: "Sign Up", path: paths.auth.signup, active: true },
  //   ],
  // },
  {
    id: 4,
    icon: FiAward,
    title: "NVQs",
    collapsible: true,
    active: true,
    subList: [
      { id: 41, title: "NVQs Add", path: paths.nvqs.nvq, active: true },
      { id: 42, title: "NVQ Level 2", path: paths.nvqs.nvq_level_2, active: true },
      { id: 43, title: "NVQ Level 3", path: paths.nvqs.nvq_level_3, active: true },
      { id: 44, title: "NVQ Level 4", path: paths.nvqs.nvq_level_4, active: true },
      { id: 45, title: "NVQ Level 5", path: paths.nvqs.nvq_level_5, active: true },
      { id: 46, title: "NVQ Level 6", path: paths.nvqs.nvq_level_6, active: true },
      { id: 47, title: "NVQ Level 7", path: paths.nvqs.nvq_level_7, active: true },
    ],
  },
  {
    id: 5,
    icon: FiBookOpen,
    title: "Courses",
    collapsible: true,
    active: true,
    subList: [
      { id: 51, title: "All Courses", path: paths.courses.all, active: true },
      { id: 52, title: "Create Course", path: paths.courses.create, active: true },
      { id: 53, title: "My Courses", path: paths.courses.my, active: true },
    ],
  },
  {
    id: 6,
    icon: FiClock,
    title: "Slots",
    collapsible: true,
    subList: [
      { id: 61, title: "View Slots", path: paths.slots.view, active: true },
      { id: 62, title: "Book Slot", path: paths.slots.book, active: true },
    ],
  },
  {
    id: 7,
    icon: FiUsers,
    title: "Students",
    path: paths.students,
    collapsible: false,
  },
  {
    id: 8,
    icon: FiUser,
    title: "Instructors",
    path: paths.instructors,
    collapsible: false,
  },
  {
    id: 9,
    icon: FiBarChart2,
    title: "Reports",
    path: paths.reports,
    collapsible: false,
  },
  {
    id: 10,
    icon: FiSettings,
    title: "Settings",
    path: paths.settings,
    collapsible: false,
  },
  {
    id: 11,
    icon: FiLogOut,
    title: "Logout",
    path: paths.logout,
    collapsible: false,
  },
];
