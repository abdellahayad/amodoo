import axios from "axios"
import { useState } from "react"
import { Search  } from "lucide-react"

export default function FriendSearch() {
    const [error, setError] = useState(null);
    const [success, setSuccess] = useState(null);
    async function friendRequestSubmit(e) {
        e.preventDefault();
        let user = e.target.friend.value.trim();
        if (user.length === 0) {
            setError(null);
            setSuccess(null);
            return;
        }

        let data;
        try {
            let { dataTmp } = await axios.post(`api/friends/requests`, { username: user })
            setError(null)
            setSuccess("request sent");

        }
        catch (e) {
            if (e.status !== 201) {
                setError(e.response.data.message)
                setSuccess(null);
            }
        }
    }

    return <form action="/api/friends" method="POST" onSubmit={friendRequestSubmit} className="mb-2 md:mb-4">
        <div className="flex items-center md:h-11 ">
            <input required type="text" name="friend" placeholder="Find a friend by username..." className="h-full w-full md:w-auto border md:text-md  px-5 py-2 rounded-l-xl text-sm"></input>
            <button type="submit" className="-ml-1 w-10 bg-primary rounded-r-xl border h-full p-2">
                <Search className="mx-auto w-full size-4 md:size-5  text-white "></Search>
            </button>
            
        </div>
        { error && <p className="ml-3 mt-0 text-red-400">{error}</p> }
        { success && <p className="ml-3 mt-0 text-green-400">{success}</p> }
    </form>
    
}