import { Users } from "lucide-react";
import { useContext } from "react";
import { ChoiceContext } from "./choiceContext";

function setButColor(object, choice, mainClass, secondClass) {
  if (choice === true) {
    ((object.butColor = mainClass), (object.iconColor = "white"));
  } else {
    ((object.butColor = secondClass), (object.iconColor = "var(--primary)"));
  }
}

export default function friendsButtons() {
  let { choice, setChoice } = useContext(ChoiceContext);

  function changeState(freindsBoll, pendingBoll) {
    setChoice({ pending: pendingBoll, friends: freindsBoll });
  }
  const classValue =
    "border px-3 py-1 md:px-6 md:py-2 rounded-xl text-xs select-none";

  const mainClass = `${classValue}  text-white bg-primary`;
  const secondClass = `${classValue}  text-primary bg-[#DDF7F1]`;

  let Friends = { butColor: "", iconColor: "" };
  let Pending = { butColor: "", iconColor: "" };

  setButColor(Friends, choice.friends, mainClass, secondClass);
  setButColor(Pending, choice.pending, mainClass, secondClass);

  const checkPending = "";

  return (
    <div className="mt-3 flex gap-2">
      <button
        className={Friends.butColor}
        onClick={() => changeState(true, false)}
      >
        <div className="flex items-center gap-2">
          <Users color={Friends.iconColor} />
          <span className="text-xs">Friends</span>
        </div>
      </button>
      <button
        className={Pending.butColor}
        onClick={() => changeState(false, true)}
      >
        <div className="flex items-center gap-2">
          <Users color={Pending.iconColor} />
          <span className="text-xs">Pending Requests</span>
        </div>
      </button>
    </div>
  );
}
