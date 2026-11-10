import FriendCard from "./FriendCard";
import axios from "axios"

export default function FriendsList()
{
    console.log(axios.get("api/friends/requests"));
    return <FriendCard />;
}