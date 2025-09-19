import { Link, useLocation } from "react-router-dom";
import { GoDotFill } from "react-icons/go";


export default function CollapsedItems({ subItems, open }) {
  const location = useLocation();

  // console.log(subItems)

  return (
    <div
      className={`overflow-hidden transition-all duration-300 ${
        open ? "max-h-96" : "max-h-0"
      }`}
    >
      <ul className="pl-4">
        {subItems?.map((subItem) => (
          <li key={subItem.id} className="mt-1">
            {subItem.path ? (
              <Link
                to={subItem.path}
                className={`flex gap-2 items-center rounded px-3 py-2 text-sm transition ${
                  location.pathname === subItem.path
                    ? "bg-[#05396C] text-white"
                    : "hover:bg-gray-200 text-gray-800"
                } ${subItem.active ? "opacity-100" : "opacity-50"}`}
              >
                <GoDotFill  size={10}/>
                {subItem.title}
              </Link>
            ) : (
              <div
                className={`px-3 py-2 text-sm ${
                  subItem.active ? "opacity-100" : "opacity-50"
                }`}
              >
                {subItem.title}
              </div>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
