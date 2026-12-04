import { useState } from "react";
import axios from 'axios';
import { toast } from "react-toastify";

function DisplayCard(props) {
    const [data, setData] = useState(props.data);
    const handleDelete = async (id) => {
        try {
            await axios.delete(`/api/notifications/${id}`, {
                withCredentials: true,
            });
            props.ondelete(id);
        }
        catch(err){
            console.log(err);
            
            toast.error(err.response?.data?.message || "Something Went Wrong");
        }
    }
    return (
        <div className={`min-h-13 py-3 bg-card/20 shadow-sm border-l-2 flex items-center relative pl-4 hover:bg-cyan-950/5
            ${data.action == 'created' ? "border-l-emerald-400" :
            data.action == 'updated' ? "border-l-sky-400" :
            data.action == 'deleted' ? "border-l-rose-400" : "border-l-slate-400"}`}
        >
            <div className="flex">
                <div className="flex">
                    <h3 className="mr-8 text-md">{data.action}</h3>
                    <p className="pr-13">{data.message}</p>
                </div>
                <div className="absolute top-0 right-0 flex justify-center items-center hover:bg-cyan-950/5 w-13 h-full"
                    onClick={() => handleDelete(data.id)}
                >
                    <img src="../../../public/images/close.png" alt="close"
                        className="w-3.5 h-3.5 cursor-pointer"
                    />
                </div>
            </div>
        </div>
    );
}

export default DisplayCard;
