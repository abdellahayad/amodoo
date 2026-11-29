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
    " flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition";

  const mainClass = `${classValue}  text-white bg-primary  `;
  const secondClass = `${classValue}  text-primary bg-gray-300/30] `;

  let Friends = { butColor: "", iconColor: "" };
  let Pending = { butColor: "", iconColor: "" };

  setButColor(Friends, choice.friends, mainClass, secondClass);
  setButColor(Pending, choice.pending, mainClass, secondClass);

  const checkPending = "";

  return (

    <div className="flex  shadow-md bg-gray-300/30 rounded-md  w-fit mb-4 mt-4  ">
      <button
        className={Friends.butColor}
        onClick={() => changeState(true, false)}
      >
        <div className="flex items-center gap-2">
          <Users className="size-4 md:size-7" color={Friends.iconColor} />
          <span className="text-xs">Friends</span>
        </div>
      </button>
      <button
        className={Pending.butColor}
        onClick={() => changeState(false, true)}
      >
        <div className="flex items-center gap-2">
          <Users className="size-4 md:size-7" color={Pending.iconColor} />
          <span className="text-xs">Pending Requests</span>
        </div>
      </button>
    </div>
  );
}
