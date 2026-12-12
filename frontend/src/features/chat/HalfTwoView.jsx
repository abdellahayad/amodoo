import { useState, useEffect, useRef } from "react";
import axios from "axios";
import { useAuth } from "../auth/AuthContext";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";



function HalfTwoView(props) {
  const [data, setData] = useState(props.data || []);
  const [messageInput, setMessageInput] = useState("");
  const messagesEndRef = useRef(null);
  const { user } = useAuth();
  const [metadata, setMetaData] = useState(props.metadata);
  const [hide, setHide] = useState(false);



  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  });

  useEffect(() => {
    setData(props.data || []);
  }, [props.data]);

  useEffect(() => {
    if (props.newMessage === null) return;

    setData((prev) => {
      let res;
      prev.some(message => message.id === props.newMessage.id)
        ? res = prev
        : res = [...prev, props.newMessage];
      return res;
    })
    console.log(props.newMessage)
  }, [props.newMessage])

  return (
    <div className="flex flex-col h-full">
      <div className="flex-none border-b border-border p-4 bg-card shadow-md">
        <p>{props.metadata.friend_name || props.metadata.channel_name}</p>
      </div>
      <div className="flex-1 min-h-0 overflow-y-auto p-4 space-y-2 ">
        {data.map((v) => (
          <div
            key={v.id}
            className={`flex ${Number(v.sender_id) === Number(user?.id) ? "justify-end" : "justify-start"}`}
          >
            <Link to={`/profile/${v.sender_id}`} className="order-2">
              <img src={`
                  ${v.avatar ?
                  v.avatar.startsWith("https") ?
                    v.avatar
                    : "/storage/" + v.avatar
                  : v.sender_id == user?.id && user?.avatar ?
                    user?.avatar.startsWith("https") ?
                      user?.avatar
                      : "/storage/" + user?.avatar
                    : "../../../public/images/default-avatar.png"}
                `}
                alt="profileImg" referrerPolicy="no-referrer" className={`w-7 h-7 rounded-2xl m-1.5 order-2 hover:w-8 hover:h-8`}
              />
            </Link>
            <div className={`${Number(v.sender_id) === Number(user?.id) ? "order-1" : "order-2"}`}>
              <p className={`text-xs px-2 mt-3 mb-1 flex ${Number(v.sender_id) === Number(user?.id) ? "justify-end" : "justify-start"}`}><span>{v.sender_id == user?.id ? "Me" : v.username}</span></p>
              <div
                className={`max-w-xs md:max-w-md rounded-2xl wrap-anywhere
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
      <div className="flex-none border-t border-border px-2 pt-2 pb-[3.5rem] md:pb-3">
        <form
          onSubmit={async (e) => {
            e.preventDefault();
            if (!messageInput.trim()) return;
            setHide(true);
            try {
              const { data } = await axios.post(
                `/api/message`,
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
              toast.error(err.response?.data?.message || "Something Went Wrong");
            }
            finally {
              setHide(false);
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
            maxLength="250"
            onChange={(e) => setMessageInput(e.target.value)}
            value={messageInput}
          />

          <button
            disabled = {hide}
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