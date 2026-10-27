import { useState, useEffect } from "react";

function StartTrip(props){

    const [startDay, setStartday] = useState(new Date());
    const [endDay, setEndday] = useState("");
    const [today, setToday] = useState(new Date().toLocaleDateString("en-CA"));
    const [days, setDays] = useState(0);

    const calculateDays = (e, b) => {
        var end;
        if (!b){
            end = new Date(e.target.value); 
        }
        else{
            end = new Date(startDay);
        }
        setEndday(end);
        setDays(Math.round((end - startDay) / 86400000 + 1));
    }

    return (
        <div className="fixed inset-0 bg-foreground/50 flex justify-center items-center">
            <form action="" className="bg-accent w-2/3 max-h-[90vh] rounded-xl shadow-xl p-4 overflow-y-auto">
                <h1>Create Trip</h1>
                <p className="text-[0.6rem]">publish the shape of it - dates and stops can shift once your crew joins.</p>
                <div className="flex">
                    <label className="w-1/2 m-2 text-[1rem]">Trip Name</label>
                    <label className="w-1/2 m-2 text-[1rem]">Trip Location</label>
                </div>
                <div className="flex">
                    <input type="text" maxlength="30" required requiredcheck  className="w-1/2 mx-2 bg-accent/50 shadow-sm border rounded-sm h-9 p-2 text-[0.8rem] border-primary/10 transition-colors duration-300 focus:outline-none focus:border-primary"/>
                    <input type="text" maxlength="30" required  className="w-1/2 mx-2 bg-accent/50 shadow-sm border rounded-sm h-9 p-2 text-[0.8rem] border-primary/10 transition-colors duration-300 focus:outline-none focus:border-primary"/>
                </div>
                <div className="p-2 mt-2">
                    <label className="block w-full my-2 text-[1rem]">Crew Number</label>
                    <input type="number" min={1} max={5}
                        onBlur={(e) => e.target.value > 5 || e.target.value < 1? 
                            e.target.value = 1 :
                            null
                        }
                        className="w-full bg-accent/50 shadow-sm border rounded-sm h-9 px-2 text-[0.8rem] border-primary/10 transition-colors duration-300 focus:outline-none focus:border-primary"
                    />
                </div>
                <div className="p-2">
                    <label className="block my-2 text-[1rem]">Visibilty(Private/public)</label>
                    <select name="visibility" defaultValue="Public"
                        className="w-full bg-accent/50 shadow-sm border rounded-sm h-9 px-2 text-[0.8rem] border-primary/10 transition-colors duration-300 focus:outline-none focus:border-primary"
                    >
                        <option value="public">Public</option>
                        <option value="private">Private</option>
                    </select>
                </div>
                <label className="block w-full p-2 mt-2 text-[1rem]">Trip Days</label>
                <div className="flex">
                    <input type="date" min={new Date().toLocaleDateString("en-CA")} 
                        onChange={(e) => new Date(e.target.value).getTime() < new Date() ?
                            setStartday(new Date()):
                            setStartday(new Date(e.target.value))
                        }
                        onBlur={(e) => new Date(e.target.value).getTime() < new Date() ?
                            e.target.value = new Date().toLocaleDateString("en-CA") :
                            null
                        }
                        className="w-1/2 mx-2 bg-accent/50 shadow-sm border rounded-sm h-9 p-2 text-[0.8rem] border-primary/10 transition-colors duration-300 focus:outline-none focus:border-primary"
                    />
                    <input type="date" min={new Date(startDay.getTime()).toLocaleDateString("en-CA")} 
                        max={new Date(startDay.getTime() + (86400000 * 14)).toLocaleDateString("en-CA")} 
                        onChange={(e) => new Date(e.target.value).getTime() < startDay || 
                            new Date(e.target.value).getTime() > startDay.getTime() + (86400000 * 14)? 
                            calculateDays(e, true):
                            calculateDays(e, false)
                        }
                        onBlur={(e) => new Date(e.target.value).getTime() < startDay ||
                                new Date(e.target.value).getTime() > startDay.getTime() + (86400000 * 14)?
                            e.target.value = startDay.toLocaleDateString("en-CA"):
                            null
                        }
                        className="w-1/2 mx-2 bg-accent/50 shadow-sm border rounded-sm h-9 p-2 text-[0.8rem] border-primary/10 transition-colors duration-300 focus:outline-none focus:border-primary"
                    />
                </div>
                <p className="pt-2 px-2 text-primary">-- {Number.isNaN(days)? 0 : days} Days --</p>
                <div className="p-2">
                    <label className="block my-2 text-[1rem]">Choose Trip Image</label>
                    <input type="file" accept=".png,.jpg,.jpeg"
                        className="w-full p-2 bg-accent/50 shadow-sm border rounded-sm h-9 px-2 text-[0.8rem] border-primary/10 transition-colors duration-300 focus:outline-none focus:border-primary"
                    />
                </div>
                <div className="px-2 my-4 flex justify-center items-center">
                    <button 
                        onClick={props.cancelClick}
                        className="w-1/5 shadow-md transition-colors hover:bg-gray-400/50 rounded-md bg-gray-400/80 text-card py-2 text-sm"
                    >Cancel</button>
                    <button type="submit"
                        className="w-full shadow-md hover:bg-primary/80 rounded-md bg-primary text-card py-2 text-sm ml-3.5"
                    >Done</button>
                </div>
            </form>
        </div>
    );
}

export default StartTrip;