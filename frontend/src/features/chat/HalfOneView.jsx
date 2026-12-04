import { useState } from "react";

function HalfOneView(props){
    const [data] = useState(props.data);
    return (
        <>
            <div key={data.id} onClick={props.onClick}
                className={`h-16 bg-transparent-xl transition-all flex items-center cursor-pointer 
                        hover:bg-primary/5 border-white/10 p-4
                        ${props.focused == data.id ? "bg-primary/10 border-l-2 border-l-primary" : ""}
                `}
            >
                <img referrerPolicy="no-referrer" src={data.cover? "/storage/" + data.cover : "../../../public/images/image1.jpg"} alt="Channel" className="h-9 w-9 mr-3 rounded-lg object-cover m-2"/>
                <p className="font-sans text-md font-medium text-forground/80 truncate">{data.channel_name}</p>
            </div>
        </>
    );
}

export default HalfOneView;
