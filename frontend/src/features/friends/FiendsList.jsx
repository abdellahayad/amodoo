import FriendCard from "./FriendCard";
import axios from "axios"
import { useContext } from "react"
import { ChoiceContext } from "./choiceContext";

async function fetchData(pending) {
    if (pending === true) {
        let { data } =  await axios.get("api/friends/requests");
        return data;
    }
    else
        return "";
}
export default function FriendsList() {
    const obj = useContext(ChoiceContext);
    let Response = fetchData(obj.choice.pending);
    console.log(Response)


    return <FriendCard />;
}