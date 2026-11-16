import { MapPinned } from "lucide-react";
import { UsersRound } from "lucide-react";
import AdvancedSearch from "./AdvancedSearch";
export default function DiscoverTitle() {

  let classNameValue = `transition-colors w-full rounded-md p-3 border-green-300 text-start`
  return (
      <div className="lg:h-15 lg:w-55 rounded-md bg-[#5d7470] text-white p-2 flex flex-col md:flex-row content-center  w-full ">
        <button
          className={classNameValue}
          style={{ backgroundColor: "var(--primary)" }}
        >
          <div className="flex gap-2 flex-wrap items-center">
            <MapPinned size="16" />
            <p>Connect on trips</p>
          </div>
        </button>
      </div>
  );
}
