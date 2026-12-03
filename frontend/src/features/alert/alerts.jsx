import { useEffect, useState } from "react";
import axios from 'axios';
import DisplayCard from "./DisplayCard";

import { useAuth } from "../auth/AuthContext";
import { Navigate } from 'react-router-dom';
import { toast } from "react-toastify";

function Alerts(){
    const [notifications, setNotifications] = useState([]);

    const { user } = useAuth();
        if (!user)
            return <Navigate to="/login" replace />;

    useEffect(() => {
        async function load(){
            try {
                const {data} = await axios.get("/api/notifications", {
                    withCredentials: true
                });
                setNotifications(data);
            } catch (err){
                toast.error(err.response?.data?.message || "Something Went Wrong");
            }
        }
        load();
    }, [])

    return (
        <div className="flex flex-col max-h-svh min-h-0">
            <h1 className=" m-2 p-4 border-b-2 shrink-0">Alerts</h1>
            <div className="flex-1 overflow-y-auto m-2 px-2 pt-2 pb-[3.5rem] md:pb-2">
                {
                    notifications.map((v) => {
                        return (
                            <DisplayCard key={v.id} data={v} ondelete={(id) => {
                                setNotifications((pre) => pre.filter((item) => Number(item.id) !== Number(id)));
                            }}/>
                        );
                    })
                }
            </div>
        </div>
    );
}

export default Alerts;