import axios from "axios"
import { useState } from "react"

export default function FriendSearch() {
    const [error, setError] = useState(null);
    const [success, setSuccess] = useState(null);
    async function friendRequestSubmit(e) {
        e.preventDefault();
        let user = e.target.friend.value.trim();
        if (user.length === 0)
        {
            setError(null);
            setSuccess(null);   
            return ;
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

    return <div className="rounded-xs py-2 px-5 bg-white mb-5">
        <form action="/api/friends" method="POST" onSubmit={friendRequestSubmit}>
            <input required type="text" name="friend" placeholder="friend username" className="border bg-muted px-5 py-2 rounded-xl">
            </input>
        </form>
        {error && <p className="mt-1 text-red-400">{error}</p>}
        {success && <p className="mt-1 text-green-400">{success}</p>}
    </div>
}