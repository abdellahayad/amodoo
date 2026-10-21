export default function TripCardUser({ profileImage = "./image.png", userName = "omar", mode = "test" }) {
  return (
    <div className="flex gap-[1rem] items-center">
      <img className=" border-[var(--primary)] w-[2.2rem] h-[2.2rem] rounded-[1.1rem]" src={profileImage}></img>
      <p className="text-white">by {userName}</p>
      <p className="pl-4 pr-4  bg-[var(--primary)] text-white rounded-sm">{mode}</p>
    </div>
  );
}
