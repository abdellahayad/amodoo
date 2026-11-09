import { Trash, MessageCircleMore } from "lucide-react";

export default function FriendCard() {
  const classValue = "px-4 py-[0.5rem] rounded-sm";
  return (
    <div className="flex mt-5 box-sizing">
      <div
        className="w-[40px] h-[40px] md:w-[48px] md:h-[48px] select-none
        border border-primary self-start rounded-full object-cover bg-black"
      ></div>
      <div className="flex w-full flex-col">
        <div className="flex">
          <div className="self-start ml-5">
            <p className="text-start font-bold text-md">ahmed traveler</p>
            <p className="text-start">
              <span className="inline-block w-[4px] h-[4px] md:w-[7px] md:h-[7px] select-none rounded-full object-cover bg-green-400 mr-1"></span>
              Online
            </p>
          </div>

          <div className="my-auto ml-auto flex">
            <button className={`${classValue}  bg-primary mr-2`}>
              <MessageCircleMore
                color="white"
                className="inline-block md:mr-2"
              />
              <span className="hidden md:inline-block">Chat</span>
            </button>
            <button className={`${classValue} bg-red-100`}>
              <Trash
                color="var(--destructive)"
                className="inline-block  md:mr-2"
              />
              <span className="hidden md:inline-block">Remove</span>
            </button>
          </div>
        </div>
        <hr className="w-full bg-black mt-3"></hr>
      </div>
    </div>
  );
}
