import { Contact } from "lucide-react";

export default function friendsHeader() {
  return (
    <div className="flex items-center gap-4 w-full">
      {/* <div>
        <Contact size="60" />
      </div> */}
      <div className="overflow-none ">
        <h1 className="font-bold text-md md:text-xl">My Friends</h1>
        <p className=" text-xs md:text-md ">Connect with your travel buddies!</p>
      </div>
    </div>
  );
}
