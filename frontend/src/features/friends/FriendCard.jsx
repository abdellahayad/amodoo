import { Trash, User, UserX, UserCheck } from "lucide-react";
import axios from "axios"
import { useAuth } from "../auth/AuthContext";
import { NavLink } from "react-router-dom";



function buttonPendingFriends() {

}
export default function FriendCard({ friendData, pending = false, setFriends }) {
  const classValue = "px-4 py-[0.5rem] rounded-sm";
  const { user } = useAuth();
  let profileLink = `/profile/${friendData.friend_id}`

  function ButtonFriends() {
    return (<div className="my-auto ml-auto flex">
      <NavLink to={profileLink} className={`${classValue} bg-primary/95 mr-2 hover:bg-primary`}><User
        color="white"
        className="inline-block md:mr-2"
      />
        <span className="hidden md:inline-block text-white">Proflie</span></NavLink>

      <button className={`${classValue} bg-red-100 hover:bg-red-200`} onClick={() => removeFriend()}>
        <Trash
          color="var(--destructive)"
          className="inline-block  md:mr-2"
        />
        <span className="hidden md:inline-block">Remove</span>
      </button>
    </div >)
  }

  async function acceptFriend() {
    // change freind to friend when naji change it

    await axios.post("api/friends", { user_id: user.id, friend_id: friendData.friend_id });
    await axios.post("api/friends", { user_id: friendData.friend_id, friend_id: user.id });
    removeFriend(pending);
  }

  async function removeFriend(isPending) {
    console.log(friendData);
    if (isPending) {
      let { data } = await axios.delete(`api/friends/requests/${friendData.friend_id}`)
      setFriends(data);
    }
    else {
      await axios.delete(`api/friends/${friendData.friend_id}`);

      setFriends((prev) => prev.filter((friend) => {
        console.log(friend.friend_id);
        console.log("test");
        return friend.friend_id !== friendData.friend_id
      })
      );
    }
  }

  function ButtonPending() {
    return (<div className="my-auto ml-auto flex">
      <button className={`${classValue}  bg-primary/95 mr-2 hover:bg-primary`} onClick={() => acceptFriend()}>
        <UserCheck
          color="white"
          className="inline-block md:mr-2"
        />
        <span className="hidden md:inline-block text-white">Accept</span>
      </button>
      <button className={`${classValue} bg-red-100 hover:bg-red-200`} onClick={() => removeFriend(true)}>
        <UserX
          color="var(--destructive)"
          className="inline-block  md:mr-2"
        />
        <span className="hidden md:inline-block" >Reject</span>
      </button>
    </div>)
  }

  
  return (
    <div className="flex box-sizing">
      <img src={friendData.avatar ?
        friendData.avatar.startsWith("https") ?
          friendData.avatar
          : "/storage/" + friendData.avatar
        : "../../../public/images/default-avatar.png"
      }
        className="w-[40px] h-[40px] md:w-[48px] md:h-[48px] select-none
        border border-primary self-start rounded-full object-cover"
      ></img>
      <div className="flex w-full flex-col">
        <div className="flex ">
          <div className="self-start ml-5">
            <p className="text-start font-bold text-sm md:text-md">{friendData.friend_name}</p>
            <p className="text-start text-xs">
              <span className="inline-block w-[4px] h-[4px] md:w-[7px] md:h-[7px]  select-none rounded-full object-cover bg-green-400 mr-1"></span>
              (online not implement)
            </p>
          </div>
          {pending === true ? ButtonPending() : ButtonFriends()}

        </div>
        {/* <hr className="w-full bg-black mt-3"></hr> */}
      </div>
    </div>
  );
}
