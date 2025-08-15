import { useState, useRef, useEffect } from "react";
import { IoIosArrowDown } from "react-icons/io";
import { IoLogOut } from "react-icons/io5";
import { MdAccountBox, MdPerson } from "react-icons/md";
import { logout } from "../../../../controllers/authController/logout";
import { toast } from "sonner"; 
import { useNavigate } from "react-router-dom";

const menuItems = [
  {
    id: 0,
    label: "Profile",
    icon: <MdPerson className="text-lg" />,
    path: "/profile",
  },
  {
    id: 1,
    label: "My Account",
    icon: <MdAccountBox className="text-lg" />,
    path: "/my-account",
  },
  {
    id: 2,
    label: "Logout",
    icon: <IoLogOut className="text-lg text-red-500" />,
    path: null, // No navigation
  },
];

export default function AccountMenu() {
  const [open, setOpen] = useState(false);
  const menuRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    function handleClickOutside(event) {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleMenuClick = (item) => {
    setOpen(false);
    if (item.label.toLowerCase() === "logout") {
      logout();
      toast.success("Logout successful!");
    } else if (item.path) {
      navigate(item.path);
    }
  };

  return (
    <div className="relative" ref={menuRef}>
      {/* Avatar + Name Button */}
      <div
        onClick={() => setOpen(!open)}
        className="flex items-center gap-2 cursor-pointer select-none"
      >
        <img
          src="https://i.pravatar.cc/40"
          alt="User Avatar"
          className="w-9 h-9 rounded-full object-cover"
        />
        <div className="hidden lg:flex gap-1">
          <p className="text-xs font-semibold text-gray-800">John Doe</p>
          <IoIosArrowDown
            className={`text-gray-500 transition-transform duration-200 ${
              open ? "rotate-180" : ""
            }`}
          />
        </div>
      </div>

      {/* Dropdown with animation */}
      <div
        className={`absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg border border-gray-100 z-50 transform transition-all duration-200 ease-out origin-top ${
          open
            ? "opacity-100 scale-100 translate-y-0"
            : "opacity-0 scale-95 -translate-y-2 pointer-events-none"
        }`}
      >
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => handleMenuClick(item)}
            className="flex items-center cursor-pointer w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
          >
            {item.icon}
            <span className="ml-2">{item.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
