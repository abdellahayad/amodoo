import { useState, useEffect, useRef } from "react";
import axios from 'axios'
import { useAuth } from "../auth/AuthContext";

function HalfTwoView(props){
    const [data, setData] = useState(props.data || []);
    const [messageInput, setMessageInput] = useState('');
    const messagesEndRef = useRef(null);
    const { user } = useAuth();

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({
            behavior: "smooth"
        });
    });

    useEffect(() => {
        setData(props.data || []);
    }, [props.data]);
    return (
        <div className="flex flex-col h-full">
            <div className="flex-none border-b border-white/10 p-4 bg-white/10">Message</div>
            <div className="flex-1 min-h-0 overflow-y-auto p-4 space-y-2">
                {data.map((v) => (
                    <div
                    key={v.id}
                    className={`flex ${Number(v.sender_id) === Number(user?.id) ? "justify-end" : "justify-start"}`}
                    >
                        <div className={`max-w-xs md:max-w-md rounded-2xl
                            ${Number(v.sender_id) === Number(user?.id) ? "rounded-br-none" : "rounded-bl-none"}
                            bg-white/10 px-4 py-2`}>
                            {v.body}
                        </div>
                    </div>
                ))}
                <div ref={messagesEndRef} />
            </div>

            <div className="flex-none border-t border-white/10 p-4">
                <form
                    onSubmit={async (e) => {
                        e.preventDefault();
                        if (!messageInput.trim())
                            return ;
                        try {
                            const {data} = await axios.post(`http://localhost:8080/api/message`, 
                                {
                                    body : messageInput,
                                    type_of_chat : props.chatType,
                                    ...(props.chatType === 'user'
                                        ? { receiver_user_id: props.target }
                                        : { receiver_channel_id: props.target }
                                    )
                                }, {withCredentials: true}
                            );
                            setData((prev) => [...prev, data]);
                            setMessageInput('');
                        }catch(err){
                            console.log(err);
                        }
                    }}
                    className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 p-2"
                >
                    <input
                        type="text"
                        placeholder="Write a message..."
                        className="min-w-0 flex-1 bg-transparent px-3 py-2
                        text-sm text-foreground placeholder:text-white/40
                        outline-none"
                        onChange={(e) => setMessageInput(e.target.value)}
                        value={messageInput}
                    />

                    <button
                        type="submit"
                        className="shrink-0 rounded-lg bg-primary px-5 py-2
                        text-sm font-medium text-white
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