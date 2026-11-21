import FriendHeader from "./friendsHeader.jsx";
import FriendsButtons from "./friendsButton.jsx";
import { ChoiceContext } from "./choiceContext.jsx";
import FriendsList from "./FiendsList.jsx";
import { useState } from "react";
import FriendSearch from "./FriendSearch.jsx";

export default function FriendsPage() {
  let [choice, setChoice] = useState({ pending: false, friends: true });
  // let test = useContext(choiceContext);
  // test = useContext(choiceContext);

  return (
    <div className="m-3 md:mt-7 md:ml-7 pb-[3.5rem] md:pb-0">
      <FriendSearch />
      <FriendHeader />
      <ChoiceContext value={{ choice, setChoice }}>
        <FriendsButtons />
        <FriendsList />
      </ChoiceContext>
    </div>
  );
}
