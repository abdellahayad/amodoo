import FriendHeader from "./friendsHeader.jsx";
import FriendsButtons from "./friendsButton.jsx";
import { ChoiceContext } from "./choiceContext.jsx";
import FriendsList from "./FiendsList.jsx";
import { useEffect, useState } from "react";
import FriendSearch from "./FriendSearch.jsx";
import { useAuth } from "../auth/AuthContext";
import { Navigate } from "react-router-dom"

export default function FriendsPage() {
  let [choice, setChoice] = useState({ pending: false, friends: true });
  const { user } = useAuth();
  // let test = useContext(choiceContext);
  // test = useContext(choiceContext);
  if (!user)
        return <Navigate to="/login" replace />;
  return (
    <div className="px-3 md:px-7 mt-3 pb-[3.5rem] md:pb-0">
      <div className="flex flex-col md:items-center md:flex-row">
        <FriendHeader />
        <FriendSearch />
      </div>
      <ChoiceContext value={{ choice, setChoice }}>
        <FriendsButtons />

        <FriendsList />
      </ChoiceContext>
    </div>
  );
}
