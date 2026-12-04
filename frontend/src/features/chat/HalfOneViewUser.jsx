import { useState } from "react";

function HalfOneViewUser(props) {
    const [data, setData] = useState(props.data);
    return (
        <>
            <div key={data.id} onClick={props.onClick}
                className={`h-16 bg-transparent-xl transition-all flex items-center cursor-pointer
                        hover:bg-primary/5  border-white/10 p-4
                        ${props.focused == data.friend_id ? "bg-primary/10 border-l-2 border-l-primary" : ""}    
                    `}
            >
                <div className="relative mr-3 m-2">
                    <img referrerPolicy="no-referrer"
                        src={data.friend_avatar?
                            data.friend_avatar.startsWith("https")?
                                data.friend_avatar 
                                : "/storage/" + data.friend_avatar
                            : "../../../public/images/default-avatar.png"
                        }
                        alt="user"
                        className="h-9 w-9 rounded-lg object-cover"
                    />

                    <span className={`absolute bottom-0 right-0 z-1 h-3 w-3 rounded-full border-2 border-white
                            ${props.online ? "bg-green-500" : "bg-gray-400"}`}
                    />
                </div>< p className="font-sans text-md font-medium text-forground/80 truncate">{data.friend_name}</p>

            </div>
        </>
    );
}

export default HalfOneViewUser;
