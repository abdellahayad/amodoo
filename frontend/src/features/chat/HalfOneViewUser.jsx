import { useState } from "react";

function HalfOneViewUser(props){
    const [data, setData] = useState(props.data);
    return (
        <>
            <div key={data.id} onClick={props.onClick}  
                className={`h-16 bg-transparent-xl transition-all flex items-center cursor-pointer
                        hover:bg-primary/5  border-white/10 p-4
                        ${props.focused == data.friend_id ? "bg-primary/10 border-l-2 border-l-primary" : ""}    
                    `}
            >
                <img src={data.friend_avatar?
                    data.friend_avatar.startsWith("https")?
                        data.friend_avatar 
                        : "/storage/" + data.friend_avatar
                    : "../../../public/images/default-avatar.png"
                 } alt="user" className="h-9 w-9 mr-3 rounded-lg object-cover m-2"/>
                <p className="font-sans text-md font-medium text-forground/80 truncate">{data.friend_name}</p>
            </div>
        </>
    );
}

export default HalfOneViewUser;
