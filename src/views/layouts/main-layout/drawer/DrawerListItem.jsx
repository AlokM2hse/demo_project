import { useState } from "react";
import CollapsedItems from "./CollapsedItems";
import { IoIosArrowDown } from "react-icons/io";
import { useLocation, Link } from "react-router-dom";
import { logout } from "../../../../controllers/authController/logout";

export default function DrawerListItem({ item }) {
  const location = useLocation();
  const [open, setOpen] = useState(false);

  const handleCollapsedItem = () => {
    // If collapsible, toggle; if not, let Link handle navigation
    if (item.collapsible) {
      setOpen(!open);
    }
  };

  const { icon: Icon, title, path, collapsible, active } = item;

  return (
    <div
      className={`flex flex-col mb-5 w-[90%] ${active ? "opacity-100" : "opacity-50"
        }`}
    >
      {collapsible ? (
        // Collapsible menu item (toggle only)
        <button
          onClick={handleCollapsedItem}
          className={`flex cursor-pointer items-center justify-between rounded-md px-3 py-2 text-left w-full transition ${location.pathname === path
              ? "bg-[#05396C] text-white"
              : "hover:bg-gray-100 text-[#052c53]"
            }`}
        >
          <div className="flex items-center gap-2">
            <Icon className={`${location.pathname === path
                ? "bg-[#05396C] text-white"
                : "hover:bg-gray-100 text-[#052c53]"
              }`} size={18} />
            <span className="text-sm">{title}</span>
          </div>
          <IoIosArrowDown
            className={`text-gray-500 transition-transform duration-200 ${open ? "rotate-180" : ""
              }`}
          />
        </button>
      ) : (
        <Link
          to={path === "/logout" ? null : path}
          onClick={(e) => {
            if (path === "/logout") {
              e.preventDefault(); 
              logout();
            }
          }}
          className={`flex items-center justify-between rounded-md px-3 py-2 text-left w-full transition ${location.pathname === path
              ? "bg-[#05396C] text-white"
              : "hover:bg-gray-100 text-gray-800"
            }`}
        >
          <div className="flex items-center gap-2">
            <Icon
              className={`${location.pathname === path
                  ? "bg-[#05396C] text-white"
                  : "hover:bg-gray-100 text-gray-800"
                }`}
              size={18}
            />
            <span className="text-sm">{title}</span>
          </div>
        </Link>

      )}

      {collapsible && (
        <CollapsedItems subItems={item.subList} open={open} />
      )}
    </div>
  );
}
