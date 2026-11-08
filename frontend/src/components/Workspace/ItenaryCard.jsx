import {PencilRuler} from "lucide-react"
import { useState } from "react"

export default function ItenaryCard() {
    const [Edit, setEdit] = useState(false)
    const [DayContent, setDayContent] = useState();
    const [Date, setDate] = useState();
    function handelSave() {
        // save the input content in daycontent
        // save the time input in date 
    }
    function handelClose() {
        setEdit(false);
    }
    return (
        <div>
        <div className="flex  bg-white mt-5 p-3">
            <h1 className="flex-1 items-right">Day 1</h1>
            <button
                className="flex gap-1 items-center px-3 border rounded-full bg-primary hover:bg-[red]"
                onClick={() => setEdit(true)}
            >
               edit <PencilRuler size={17}/>
            </button>   
        </div>
            {Edit && (
                <div className="flex justify-between bg-white p-4">
                    <div className="flex  gap-2">
                        <input type="time" className="border rounded-full px-2"/>
                        <input type="text" placeholder="type somting" className="w-full md:w-185 border rounded-[27px] p-3"/>
                    </div>  
                    <div className="flex gap-3 px-3 ">
                        <button 
                            className="rounded-full px-4 border bg-primary hover:bg-[red]"
                            /*onClick={handelSave}*/
                        >save</button>
                        <button 
                            className="rounded-full px-4 border hover:bg-[grey]"
                            onClick={handelClose}
                        >close</button>
                    </div>
                </div>
             
            )}
        </div>


    )
}