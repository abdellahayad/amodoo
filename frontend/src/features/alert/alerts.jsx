import { useEffect, useState } from "react";
import axios from 'axios';
import DisplayCard from "./DisplayCard";

function Alerts(){
    const [notifications, setNotifications] = useState([]);

    useEffect(() => {
        async function load(){
            try {
                const {data} = await axios.get("/api/notifications", {
                    withCredentials: true
                });
                setNotifications(data);
                console.log(data);
                console.log("notification");
            } catch (err){
                console.log(err);
            }
        }
        load();
    }, [])

    return (
        <div className="flex flex-col h-svh min-h-0">
            <h1 className=" m-2 p-4 border-b-2 shrink-0">Alerts</h1>
            <div className="flex-1 overflow-y-auto m-2 p-2">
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