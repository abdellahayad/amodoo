// import { Separator } from "@/components/ui/separator";
import { useState } from "react";

function HalfOneView(props){
    const [data, setData] = useState(props.data);
    // const [img] = useState("");
    return (
        <>
            <div key={data.id} onClick={props.onClick} 
                className="h-16 bg-transparent-xl transition-all flex items-center cursor-pointer
                        hover:bg-primary/10  border-white/10 p-4 hover:border-l-2 hover:border-l-primary"
            >
                {/* befor push in somewere in code the trips are generate an rendom image so you need to delete it */}
                <img src={data.cover? "http://localhost:8080/storage/" + data.cover : "../../../public/images/image1.jpg"} alt="Channel" className="h-9 w-9 mr-3 rounded-lg object-cover m-2"/>
                {console.log(" hdkjshkjsahkjdsakjdsahkj " + data.cover)}
                <p className="font-sans text-md font-medium text-forground/80">{data.channel_name}</p>
            </div>
            {/* <Separator/> */}
        </>
    );
}

export default HalfOneView;
