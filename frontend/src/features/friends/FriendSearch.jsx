import axios from "axios"
import { useState } from "react"
import { UserRoundPlus } from "lucide-react"
import { toast } from 'react-toastify';

export default function FriendSearch() {
    async function friendRequestSubmit(e) {
        e.preventDefault();
        let user = e.target.friend.value.trim();
        if (user.length === 0) {
            return;
        }

        let data;
        try {
            let { dataTmp } = await axios.post(`api/friends/requests`, { username: user })
            toast.success("request sent", {
                position: window.innerWidth < 640 ? "bottom-center" : "top-center",
            });

        }
        catch (e) {
            if (e.status !== 201) {
                toast.error(e.response.data.message, {
                    position: window.innerWidth < 640 ? "bottom-center" : "top-center",
                });
            }
        }
    }

    return <form action="/api/friends" method="POST" onSubmit={friendRequestSubmit} className="mt-4">
        <div className="flex items-center md:h-11 ">
            <input required type="text" name="friend" placeholder="add friend by username..." className="h-full w-full md:w-auto border md:text-md  px-5 py-2 rounded-l-xl text-sm"></input>
            <button type="submit" className="-ml-1 w-10 bg-primary rounded-r-xl border h-full p-2">
                <UserRoundPlus className="mx-auto w-full size-4 md:size-5  text-white "></UserRoundPlus>
            </button>

        </div>
    </form>

}