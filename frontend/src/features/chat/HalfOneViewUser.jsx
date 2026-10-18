// import { Separator } from "@/components/ui/separator";
import { useState } from "react";

function HalfOneViewUser(props){
    const [data, setData] = useState(props.data);
    return (
        <>
            <div key={data.id} onClick={props.onClick}  
                className="h-16 bg-transparent-xl transition-all flex items-center cursor-pointer
                        hover:bg-white/10  border-white/10 p-4 hover:border-l-2 hover:border-l-primary"
            >
                <img src="../../../public/images/image1.jpg" alt="user" className="h-9 w-9 mr-3 rounded-lg object-cover m-2"/>
                <p className="font-sans text-md font-medium text-white/80">{data.freind_name}</p>
            </div>
            {/* <Separator/> */}
        </>
    );
}

export default HalfOneViewUser;
