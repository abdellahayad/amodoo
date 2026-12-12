import { Trash, User, UserX, UserCheck } from "lucide-react";
import axios from "axios"
import { useAuth } from "../auth/AuthContext";
import { NavLink } from "react-router-dom";
import Echo from "../../services/Echo"
import { useContext, useEffect, useState } from "react"
import { UsersStatusContext } from "../../context/UsersStatusContext";
import { toast } from "react-toastify";


function buttonPendingFriends() {

}
export default function FriendCard({ friendData, pending = false, setFriends }) {
  const { usersStatus, setUsersStatus } = useContext(UsersStatusContext);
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
    try {
      await axios.post("api/friends", { friend_id: friendData.friend_id });
      setFriends((prev) => prev.filter((friend) => friend.friend_id !== friendData.friend_id));
    } catch (e) {
        toast.error(e.response?.data?.message || "Something Went Wrong");
    }
  }

  async function removeFriend(isPending) {
    if (isPending) {
      setFriends((prev) => prev.filter((friend) => {
        return friend.friend_id !== friendData.friend_id
      }));
      let { data } = await axios.delete(`api/friends/requests/${friendData.friend_id}`)
    }
    else {
      setFriends((prev) => prev.filter((friend) => {
        return friend.friend_id !== friendData.friend_id
      }));
      await axios.delete(`api/friends/${friendData.friend_id}`);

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


  let onlineCard = <div className="flex items-center text-xs text-slate-400">
    <span className="inline-block w-[4px] h-[4px] md:w-[7px] md:h-[7px]  select-none rounded-full object-cover bg-red-600 mr-1"></span>
    offline
  </div>

  if (usersStatus) {
    for (let i = 0; i < usersStatus.length; i++) {
      let userId = usersStatus[i].userId;
      if (userId === friendData.friend_id)
        onlineCard = <div className="flex items-center text-xs text-green-600">
          <span className="inline-block w-1 h-1 md:w-1.75 md:h-1.75  select-none rounded-full object-cover bg-green-600 mr-1"></span>
          online
        </div>
    }
  }
  friendData.friend_avatar === undefined ? friendData.friend_avatar = friendData.avatar : true;
  return (
    <div className="flex   p-2  rounded-sm hover:bg-slate-200  transition-all duration-300 ease-in-out" >
      <img referrerPolicy="no-referrer" src={friendData.friend_avatar ?
        friendData.friend_avatar.startsWith("https") ?
          friendData.friend_avatar
          : "/storage/" + friendData.friend_avatar
        : "../../../public/images/default-avatar.png"
      }
        className=" w-[40px] h-[40px] md:w-[48px] md:h-[48px] select-none
        border border-primary self-start rounded-full object-cover"
      ></img>
      <div className="flex w-full flex-col">
        <div className="flex ">
          <div className="self-start ml-5">
            <p className="text-start font-bold text-sm md:text-base">{friendData.friend_name}</p>
            {onlineCard}
          </div>
          {pending === true ? ButtonPending() : ButtonFriends()}
        </div>
      </div>
    </div>
  );
}
