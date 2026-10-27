
export default function TripCardUser({ profileImage = "./image.png", userName = "default", mode = "public" }) {

  let bgMode;
  if (mode == "public")
      bgMode = "bg-primary";
    else
      bgMode = "bg-foreground";
  return (
    <div className="flex gap-[1rem] items-center text-red">
      <img className="  border border-primary w-[2.2rem] h-[2.2rem] rounded-[1.1rem]" src={profileImage}></img>
      <p className="text-inherit capitalize" >by {userName}</p>
      <p className={`pl-4 pr-4 ${bgMode} text-white rounded-sm capitalize`}>{mode}</p>
    </div>
  );
}
