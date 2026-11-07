// import { Separator } from "@/components/ui/separator";
import { useState } from "react";

function HalfOneView(props){
    const [data, setData] = useState(props.data);
    return (
        <>
            <div key={data.id} onClick={props.onClick} 
                className="h-16 bg-transparent-xl transition-all flex items-center cursor-pointer
                        hover:bg-primary/10  border-white/10 p-4 hover:border-l-2 hover:border-l-primary"
            >
                <img src={"http://localhost:8080/storage/" + data.cover} alt="Channel" className="h-9 w-9 mr-3 rounded-lg object-cover m-2"/>
                <p className="font-sans text-md font-medium text-forground/80">{data.channel_name}</p>
            </div>
            {/* <Separator/> */}
        </>
    );
}

export default HalfOneView;
