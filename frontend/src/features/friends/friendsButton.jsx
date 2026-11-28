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

  // <div className='flex gap-1 p-1 bg-muted/50 rounded-xl mb-6 w-fit'>
  //                   <button
  //                       onClick={() => setTab('profile')}
  //                       className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition
  //                           ${tab == 'profile'
  //                               ? 'bg-card text-foreground shadow-sm border border-border'
  //                               : 'text-muted-foreground hover:text-foreground'}`}
  //                   >
  //                       Profile
  //                   </button>
  //                   <button
  //                       onClick={() => setTab('security')}
  //                       className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition
  //                           ${tab == 'security'
  //                               ? 'bg-card text-foreground shadow-sm border border-border'
  //                               : 'text-muted-foreground hover:text-foreground'}`}
  //                   >
  //                       Security
  //                   </button>
  //               </div>
  return (
    
    <div className='flex gap-1 p-1 bg-muted/50 rounded-xl mb-6 w-fit'>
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
