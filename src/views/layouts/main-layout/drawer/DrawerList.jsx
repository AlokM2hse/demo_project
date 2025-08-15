import { Link } from "react-router-dom";
import DrawerListItem from "./DrawerListItem";
import { drawerItems } from "@/models/data/drwerItems";
import M2hseLogo from '@/assets/m2hse-logo.svg'
import { rootPaths } from "@/models/data/drwerItems";

export default function DrawerList() {
  return (
    <div className="h-full flex flex-col">
      <div className="flex my-3 items-center gap-2 px-4 py-3">
        <Link to={rootPaths.root} className="flex items-center gap-2">
          <img src={M2hseLogo} alt="m2hse-logo"  className="w-32 md:w-w-40 xl:w-48"/>
        </Link>
      </div>

      <div className="flex-1 flex flex-col justify-between overflow-y-auto px-4 pb-4 ">
        <ul className="space-y-1">
          {drawerItems?.map((drawerItem) => (
            <DrawerListItem key={drawerItem.id} item={drawerItem} />
          ))}
        </ul>
      </div>
    </div>
  );
}
