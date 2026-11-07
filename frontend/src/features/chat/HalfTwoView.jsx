import { useState, useEffect, useRef } from "react";
import axios from "axios";
import { useAuth } from "../auth/AuthContext";
import { useEcho, useConnectionStatus } from "@laravel/echo-react";

// debug function
function ConnectionIndicator() {
  const status = useConnectionStatus(); // Automatically updates when status changes
  console.log(`Connection: ${status}`);
}

function HalfTwoView(props) {
  const [data, setData] = useState(props.data || []);
  const [messageInput, setMessageInput] = useState("");
  const messagesEndRef = useRef(null);
  const { user } = useAuth();
  // const [img, setImg] = useState(user?.avatar);
  // const [selectedUser, setSelectedUser] = useState(null);

  function webSocket() {
    const { user } = useAuth();
    const { leaveChannel, leave, stopListening, listen } = useEcho(
      `channel.${props.target}`,
      "broadcastMessage",
      (e) => {
        if (e.sender_id !== user?.id) setData((prev) => [...prev, e]);
      },
    );
  }

  webSocket();

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  });

  useEffect(() => {
    setData(props.data || []);
  }, [props.data]);
  return (
    <div className="flex flex-col h-full">
      {ConnectionIndicator()}
      <div className="flex-none border-b border-border p-4 bg-card shadow-md">
        Message
      </div>
      <div className="flex-1 min-h-0 overflow-y-auto p-4 space-y-2 ">
        {" "}
        {console.log("jdsajlkdsajlkdsajlkdsajlkdsajlkdsaj " + user?.avatar)}
        {/*bg-[url('../../../public/images/chat.jpeg')]  bg-cover bg-center opacity-50*/}
        {data.map((v) => (
          <div
            key={v.id}
            className={`flex ${Number(v.sender_id) === Number(user?.id) ? "justify-end" : "justify-start"}`}
          >
            <img src={`
                ${v.avatar ? 
                  v.avatar.startsWith("https")?
                    v.avatar 
                    : "http://localhost:8080/storage/" + v.avatar 
                  : v.sender_id == user?.id ? "http://localhost:8080/storage/" + user?.avatar : "../../../public/images/default-avatar.png"}
              `}
              // onClick={() => setSelectedUser(v)}
              alt="profileImg" className={`w-7 h-7 rounded-2xl m-1.5 order-2`}
            />
            <div className={`${Number(v.sender_id) === Number(user?.id) ? "order-1": "order-2"}`}>
              <p className={`text-xs px-2 mt-3 mb-1 flex ${Number(v.sender_id) === Number(user?.id) ? "justify-end" : "justify-start"}`}><span>{v.sender_id == user?.id? "Me" : v.username}</span></p>
              <div
                className={`max-w-xs md:max-w-md rounded-2xl
                              ${Number(v.sender_id) === Number(user?.id) ? "rounded-tr-none" : "rounded-tl-none"}
                              bg-card px-4 py-2`}
              >
                {v.body}
              </div>
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>
      <div className="flex-none border-t border-border p-4">
        <form
          onSubmit={async (e) => {
            e.preventDefault();
            if (!messageInput.trim()) return;
            try {
              const { data } = await axios.post(
                `http://localhost:8080/api/message`,
                {
                  body: messageInput,
                  type_of_chat: props.chatType,
                  ...(props.chatType === "user"
                    ? { receiver_user_id: props.target }
                    : { receiver_channel_id: props.target }),
                },
                { withCredentials: true },
              );
              setData((prev) => [...prev, data]);
              setMessageInput("");
            } catch (err) {
              console.log(err);
            }
          }}
          className="flex items-center gap-3 shadow-xl rounded-xl border border-border bg-card p-2"
        >
          <input
            type="text"
            placeholder="Write a message..."
            className="min-w-0 flex-1 bg-transparent px-3 py-2
                        text-sm text-foreground placeholder:text-muted-foreground
                        outline-none"
            onChange={(e) => setMessageInput(e.target.value)}
            value={messageInput}
          />

          <button
            type="submit"
            className="shrink-0 rounded-lg shadow-md bg-primary px-5 py-2
                        text-sm font-medium text-primary-foreground
                        transition-colors hover:bg-primary/80
                        active:scale-95"
          >
            Send
          </button>
        </form>
      </div>
    </div>
  );
}

export default HalfTwoView;



// {selectedUser && (
//               <div
//                   className="fixed inset-0 z-40"
//                   onClick={() => setSelectedUser(null)}
//               >
//                   <div
//                       className="absolute top-1/2 left-1/2 -translate-x-1/2
//                                 -translate-y-1/2 w-72 rounded-xl
//                                 bg-[#202225] text-white shadow-2xl
//                                 border border-[#3F4147] overflow-hidden"
//                       onClick={(e) => e.stopPropagation()}
//                   >
//                       {/* Cover */}
//                       <div className="h-20 bg-[#5865F2] relative">

//                           {/* Avatar centered */}
//                           <img
//                               src={
//                                   selectedUser.avatar
//                                       ? (selectedUser.avatar.startsWith("https")
//                                           ? selectedUser.avatar
//                                           : `http://localhost:8080/storage/${selectedUser.avatar}`)
//                                       : "/images/default-avatar.png"
//                               }
//                               className="absolute left-1/2 -bottom-10
//                                         -translate-x-1/2 w-20 h-20
//                                         rounded-full border-4 border-[#202225]
//                                         object-cover"
//                           />

//                       </div>

//                       <div className="pt-12 px-5 pb-5 text-center">

//                           {/* Username */}
//                           <h3 className="font-bold text-xl">
//                               {selectedUser.username}
//                           </h3>

//                           <p className="text-xs text-gray-400 mt-1">
//                               {selectedUser.status || "Offline"}
//                           </p>

//                           <hr className="border-gray-600 my-4" />

//                           {/* About */}
//                           <div className="text-left">
//                               <p className="text-xs text-gray-400 mb-2">
//                                   ABOUT ME
//                               </p>

//                               <p className="text-sm text-gray-200">
//                                   {selectedUser.bio || "No description available."}
//                               </p>
//                           </div>

//                           <hr className="border-gray-600 my-4" />

//                           {/* Close */}
//                           <button
//                               onClick={() => setSelectedUser(null)}
//                               className="w-full bg-[#5865F2] hover:bg-[#4752C4]
//                                         rounded-lg py-2 text-sm font-medium
//                                         transition-colors"
//                           >
//                               Close
//                           </button>

//                       </div>
//                   </div>
//               </div>
//           )}