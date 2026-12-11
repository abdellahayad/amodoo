export default function TripCardUser({ profileImage = null, userName = "default" }) {

  console.log(profileImage);
  return (
    <div className="flex gap-[0.7rem] items-center text-red">

      <img referrerPolicy="no-referrer" className="  border border-primary w-[1.8rem] h-[1.8rem] rounded-[0.9rem]" src={profileImage ?
        profileImage.startsWith("https") ?
          profileImage
          : "/storage/" + profileImage
        : "../../../public/images/default-avatar.png"
      }></img>
      <p className="text-inherit capitalize font-bold" >{userName}</p>
    </div>
  );
}

