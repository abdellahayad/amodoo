import { Contact } from "lucide-react";

export default function friendsHeader() {
  return (
    <div className="flex items-center gap-4 w-full">
      {/* <div>
        <Contact size="60" />
      </div> */}
      <div className="overflow-none ">
        <h1 className="text-2xl pt-2">My Friends</h1>
        <p className=" text-sm text-gray-600/70 mt-1">Connect with your travel buddies!</p>
      </div>
    </div>
  );
}
