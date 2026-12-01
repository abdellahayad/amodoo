import FriendCard from "./FriendCard";
import axios from "axios"
import { useContext, useState, useEffect } from "react"
import { ChoiceContext } from "./choiceContext";


export default function FriendsList() {
    const [friendsReq, setFriendsReq] = useState("");
    const obj = useContext(ChoiceContext);

    async function fetchData(pending) {
        if (pending === true) {
            let { data } = await axios.get("api/friends/requests");
            setFriendsReq(data);
        }
        else {
            let { data } = await axios.get("api/friends");
            setFriendsReq(data);
        }
    }

    useEffect(() => { fetchData(obj.choice.pending) }, [obj.choice.pending]);

    let array = [];
    for (const key in friendsReq) {
        {
            console.log(friendsReq[key])
            array.push(<div className="" key={friendsReq[key].id}>
                <FriendCard  pending={obj.choice.pending} setFriends={setFriendsReq} friendData={friendsReq[key]} />
                <hr className="mb-3 mt-1"></hr>
            </div>);
        }
    }

    if (array.length === 0)
        return <div className="flex flex-col items-center justify-center  p-8 min-h-64 text-center bg-white border border-slate-200 rounded-xl">
            <div key={0} className="p-4 rounded-full bg-sky-100 text-sky-600">
                {obj.choice.pending ? "📩" : "👥"}
            </div>
            <h2 className="text-lg font-semibold text-slate-800">
                {obj.choice.pending ? "No pending requests" : "No friends yet"}
            </h2>
            <p className="text-sm text-slate-500 max-w-xs">
                {obj.choice.pending
                    ? "You don't have any friend requests right now."
                    : "Start connecting with people and build your community!"}
            </p>
        </div>

    return <div className="flex flex-col bg-white p-3 rounded-xl">
        {array}
    </div>
}