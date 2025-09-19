
import { HiMenu } from "react-icons/hi";
import { IoNotificationsOutline } from "react-icons/io5";
import { FiSearch } from "react-icons/fi";
import { AppBar, Box } from "@mui/material";
import AccountMenu from "./AccountMenu";

const TopBar = ({ drawerWidth, onHandleDrawerToggle }) => {
  return (
    <AppBar
      position="fixed"
      elevation={0}
      sx={{
        width: { md: `calc(100% - ${drawerWidth + 1}px)` },
        ml: { sm: `${drawerWidth}px` },

        backgroundColor: "white",
        borderLeft: 0,
        borderBottom: '1px solid #e2e8f0',
        padding: "5px 0"
      }}
    >
      <div className="flex h-[64px] items-center justify-between px-4 sm:px-6">
        {/* --- Left Side (Mobile View) --- */}
        <div className="flex justify-center items-center gap-4">
          <Box sx={{ display: { md: 'none' } }}>
            <button
              onClick={onHandleDrawerToggle}
              className="text-gray-600 hover:text-gray-900 cursor-pointer"
              aria-label="Open sidebar"
            >
              <HiMenu size={26} />
            </button>
          </Box>


          <div className="hidden md:flex items-center relative">
            <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Search..."
              className="h-10 w-72 rounded-lg border text-gray-800 border-gray-200 bg-gray-50 pl-12 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>


        {/* Right Side: Icons and User Profile */}
        <div className="flex items-center gap-4 lg:gap-5 xl:gap-8">
          <button className="relative cursor-pointer text-gray-600 hover:text-gray-900 focus:outline-none" aria-label="Notifications">
            <IoNotificationsOutline size={26} />
            <span className="absolute -top-1 -right-1 flex h-4 w-4">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-4 w-4 bg-red-500 text-white text-xs items-center justify-center">
                3
              </span>
            </span>
          </button>

          <button className="md:hidden text-gray-600 hover:text-gray-900 focus:outline-none" aria-label="Search">
            <FiSearch size={26} />
          </button>
          <AccountMenu />
        </div>
      </div>
    </AppBar>
  );
};

export default TopBar;

