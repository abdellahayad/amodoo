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
            array.push(<FriendCard key={friendsReq[key].id} pending={obj.choice.pending} setFriends={setFriendsReq} friendData={friendsReq[key]} />);
        }
    }

    return array;
}