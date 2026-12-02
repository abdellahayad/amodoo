import { useState, useEffect } from "react";
import axios from 'axios'
import cities from '../../data/cities.json'
import { toast } from "react-toastify";

function StartTrip(props){

    const [startDay, setStartday] = useState(new Date());
    const [endDay, setEndday] = useState("");
    const [days, setDays] = useState(0);

    const [title, setTitle] = useState("");
    const [destination, setDestination] = useState("");
    const [crew, setCrew] = useState(2);
    const [visibility, setVisibility] = useState("public");
    const [cover, setCover] = useState();
    const [hide, setHide] = useState(false);
    const [erroCover, setErrorCover] = useState("");
    const [disabled, setDisabled] = useState(true);
    const [imgLoadError, setImgLoadError] = useState("");


    const calculateDays = (e, b) => {
        var end;
        if (!b){
            end = new Date(e.target.value); 
        }
        else{
            end = new Date(startDay);
        }
        setEndday(end);
        setDays(Math.ceil((end - startDay) / 86400000) + 1);
    }

    async function send(e) {
        e.preventDefault();
        setHide(true);

        const formData = new FormData();
        formData.append("title", title);
        formData.append("destination", destination);
        formData.append("crew", crew);
        formData.append("visibility", visibility);
        formData.append("day_number", days);
        formData.append("start_date", startDay.toLocaleDateString("en-CA"));
        formData.append("end_date", new Date(endDay).toLocaleDateString("en-CA"));
        formData.append("cover", cover);
        formData.append("stat", "planning");

        try {
            const { data } = await axios.post("/api/trips", formData, {
                withCredentials: true,
            });

            console.log("Trip created:", data.data);
            setImgLoadError("");
            props.onCreate();
            props.cancelClick();
            toast.success("Trip Created Successfully")
        } catch (err) {
            console.log(err.response?.data || err.message);
            setHide(false);
            setImgLoadError(err.response?.data.message);
            toast.error(err.response.data.message);
        }
    }

    const handleCoverChange = (e) => {
        const file = e.target.files[0];
        if (file && file.size >  2 * 1024 * 1024){
            e.target.value = "";
            setErrorCover("Image size must not exceed 2 MB.");
            setCover(null);
            return ;
        }
        setErrorCover("");
        setImgLoadError("");
        setCover(file);
    }

    return (
        <div className="fixed inset-0 bg-foreground/50 flex justify-center items-center pb-[3rem] md:pb-0">
            <form action="" className="bg-accent  w-2/3 max-h-[90vh] rounded-xl shadow-xl p-4 overflow-y-auto"
                onSubmit={send}
            >
                <h1>Create Trip</h1>
                <p className="text-[0.6rem]">publish the shape of it - dates and stops can shift once your crew joins.</p>
                <div className="flex">
                    <label className="w-1/2 m-2 text-[1rem]">Trip Name</label>
                    <label className="w-1/2 m-2 text-[1rem]">Trip Location</label>
                </div>
                <div className="flex">
                    <input type="text" onChange={(e) => setTitle(e.target.value)} maxLength="30" required className="w-1/2 mx-2 bg-accent/50 shadow-sm border rounded-sm h-9 p-2 text-[0.8rem] border-primary/10 transition-colors duration-300 focus:outline-none focus:border-primary"/>
                    {/* <input type="text" onChange={(e) => setDestination(e.target.value)} maxlength="30" required  className="w-1/2 mx-2 bg-accent/50 shadow-sm border rounded-sm h-9 p-2 text-[0.8rem] border-primary/10 transition-colors duration-300 focus:outline-none focus:border-primary"/> */}
                    <select onChange={(e) => setDestination(e.target.value)} required  
                        className="w-1/2 mx-2 bg-accent/50 shadow-sm border rounded-sm h-9 p-2 text-[0.8rem] border-primary/10 transition-colors duration-300 focus:outline-none focus:border-primary"
                    >
                    <option value="">Select a city</option>
                    {
                        cities.map((v) => <option key={v.id} value={v.ville}>{v.ville}</option>)
                    }
                    </select>
                </div>
                <div className="p-2 mt-2">
                    <label className="block w-full my-2 text-[1rem]">Crew Number 
                        <span className="text-primary text-[12px]"> (2 - 15)</span>
                    </label>
                    <input type="number" required min={2} max={15}
                        onChange={(e) => e.target.value > 15 || e.target.value < 2? 
                            setCrew(2):
                            setCrew(e.target.value)
                        }
                        onBlur={(e) => e.target.value > 15 || e.target.value < 2? 
                            e.target.value = 2 :
                            null
                        }
                        className="w-full bg-accent/50 shadow-sm border rounded-sm h-9 px-2 text-[0.8rem] border-primary/10 transition-colors duration-300 focus:outline-none focus:border-primary"
                    />
                </div>
                <div className="p-2">
                    <label className="block my-2 text-[1rem]">Visibilty(Private/public)</label>
                    <select name="visibility" defaultValue="Public" required onChange={(e) => setVisibility(e.target.value)}
                        className="w-full bg-accent/50 shadow-sm border rounded-sm h-9 px-2 text-[0.8rem] border-primary/10 transition-colors duration-300 focus:outline-none focus:border-primary"
                    >
                        <option value="public">Public</option>
                        <option value="private">Private</option>
                    </select>
                </div>
                <label className="block w-full p-2 mt-2 text-[1rem]">Trip Days</label>
                <div className="md:flex pr-4 md:pr-0">
                    <input type="date" required min={new Date().toLocaleDateString("en-CA")} 
                        onChange={(e) => new Date(e.target.value).getTime() < new Date() ?
                            setStartday(new Date()):
                            setStartday(new Date(e.target.value))
                        }
                        onBlur={(e) => {
                            if (!e.target.value)
                                return ;
                            setDisabled(false);
                            return (
                            new Date(e.target.value).getTime() < new Date() ?
                            e.target.value = new Date().toLocaleDateString("en-CA") :
                            null)
                        }}
                        disabled = {!disabled}
                        className="mt-2 w-full md:w-1/2 mx-2 bg-accent/50 shadow-sm border rounded-sm h-9 p-2 text-[0.8rem] border-primary/10 transition-colors duration-300 focus:outline-none focus:border-primary"
                    />
                    <input type="date" required min={new Date(startDay.getTime()).toLocaleDateString("en-CA")} 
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
                        disabled = {disabled}
                        className="mt-2 w-full md:w-1/2 mx-2 bg-accent/50 shadow-sm border rounded-sm h-9 p-2 text-[0.8rem] border-primary/10 transition-colors duration-300 focus:outline-none focus:border-primary"
                    />
                </div>
                <p className="pt-2 px-2 text-primary">-- {Number.isNaN(days)? 0 : days} Days --</p>
                <div className="p-2">
                    <label className="block my-2 text-[1rem]">Choose Trip Image</label>
                    <input type="file" required accept=".png,.jpg,.jpeg" onChange={(e) => handleCoverChange(e)}
                        className="w-full p-2 bg-accent/50 shadow-sm border rounded-sm h-9 px-2 text-[0.8rem] border-primary/10 transition-colors duration-300 focus:outline-none focus:border-primary"
                    />
                    <p className="text-red-400 pt-1">{erroCover}</p>
                    <p className="text-red-400 pt-1">{imgLoadError}</p>
                </div>
                <div className="px-2 my-4 flex justify-center items-center">
                    <button
                        type='button'
                        onClick={props.cancelClick}
                        className="w-2/5 md:w-1/5 shadow-md transition-colors hover:bg-gray-400/50 rounded-md bg-gray-400/80 text-card py-2 text-sm"
                    >Cancel</button>
                    <button type="submit" disabled={hide}
                        className="w-full shadow-md hover:bg-primary/80 rounded-md bg-primary text-card py-2 text-sm ml-3.5"
                    >Done</button>
                </div>
            </form>
        </div>
    );
}

export default StartTrip;