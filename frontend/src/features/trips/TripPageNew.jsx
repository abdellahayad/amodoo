import { useState, useEffect } from "react";
import axios from 'axios'
import StartTrip from "./StartTrip";
import TripCard from "./TripCard";
import { useAuth } from "../auth/AuthContext";
import { MapPinCheck } from "lucide-react";
import { Navigate } from 'react-router-dom';


function TripPageNew() {
    const [tab, setTab] = useState("hosted");
    const [status, setStatus] = useState("all");
    const [trip, setTrips] = useState([]);
    const [ownedTrips, setOwnedTrips] = useState([]);
    const [joinedTrips, setJoinedTrips] = useState([]);
    const [showForm, setShowForm] = useState(false);
    const { user } = useAuth();

    if (!user)
        return <Navigate to="/login" replace />;

    async function load() {
        try {
            const { data: hosted } = await axios.get("/api/trips", {
                withCredentials: true,
            });
            const { data: joined } = await axios.get("/api/trips/joined", {
                withCredentials: true,
            });
            setTrips(hosted.data);
            setOwnedTrips(hosted.data);
            setJoinedTrips(joined);
            console.log(hosted.data);
            console.log(joined);
        } catch (err) {
            console.log(err);
        }
    }

    useEffect(() => {
        load();
    }, []);

    const cancelClick = () => {
        setShowForm(false)
    }



    const userId = user?.id;
    const hosted = trip.filter((t) => String(t.owner_id) === String(userId));
    const joined = trip.filter((t) => String(t.owner_id) !== String(userId));

    const scoped = tab === "hosted" ? hosted : joined;
    const visible = scoped.filter((t) => status === "all" || t.stat === status);
    
    return (
        <div className="m-6">
            <div className="relative flex">
                <p className="text-primary font-mono text-[0.6rem] tracking-[0.2rem] uppercase">Your travel workspace</p>
                <div className="flex absolute right-6 top-2 shadow-md bg-gray-300/30 rounded-md">
                    <button
                        onClick={() => setTab("hosted")}
                        className={`px-4 py-1.5 text-sm ${tab === "hosted" ? "shadow-md rounded-md bg-primary text-card" : "bg-card/20"
                            }`}>
                        Trip I Host ({ownedTrips.length})
                    </button>
                    <button
                        onClick={() => setTab("joined")}
                        className={`px-4 py-1.5 text-sm ${tab === "joined" ? "shadow-md rounded-md bg-primary text-card" : "bg-card/20"
                            }`}>
                        Trip I Joined ({joinedTrips.length})
                    </button>
                </div>
            </div>
            <h1 className="text-[3.5rem] mt-2">Trips</h1>
            <p className="text-gray-600/70">Trips you started — manage who joins, plan together, keep everyone moving.</p>
            <div className="flex justify-between mt-10 border-b-1 pb-2">
                <h1 className="font-bold text-[2rem]">Your Trips</h1>
                <div className="flex items-center gap-3.5 rounded-md">
                    <div className="flex shadow-md p-1 bg-gray-300/30 rounded-md">
                        <button
                            onClick={() => setStatus("all")}
                            className={`px-4 py-1.5 text-sm rounded-l-md bg ${status === "all" ? "shadow-md rounded-md bg-primary/10  text-primary" : ""
                                }`}>
                            All
                        </button>
                        <button
                            onClick={() => setStatus("planning")}
                            className={`px-4 py-1.5 text-sm ${status === "planning" ? "shadow-md rounded-md bg-primary/10  text-primary" : ""
                                }`}>
                            Planning
                        </button>
                        <button
                            onClick={() => setStatus("confirmed")}
                            className={`px-4 py-1.5 text-sm ${status === "confirmed" ? "shadow-md rounded-md bg-primary/10  text-primary" : ""
                                }`}>
                            Confirmed
                        </button>
                        <button
                            onClick={() => setStatus("past")}
                            className={`px-4 py-1.5 text-sm rounded-r-md  ${status === "past" ? "shadow-md rounded-md bg-primary/10 text-primary" : ""
                                }`}>
                            Past
                        </button>
                    </div>
                    <button className="shadow-md hover:bg-primary/80 rounded-md bg-primary text-card px-4 py-2 text-sm ml-3.5" onClick={() => { setShowForm(true) }}>Start Trip</button>
                </div>
            </div>
            <div className="grid gap-3 grid-cols-1 md:grid-cols-2 lg:grid-cols-3 mt-6">
               {ownedTrips.length === 0? (
                <div className="col-span-full flex min-h-[300px] flex-col items-center justify-center gap-2 rounded-lg border border-dashed text-center">
                    <MapPinCheck />
                    <h2>No trips here yet</h2>
                    <p>Start one and it shows up here the moment you publish</p>
                    <button onClick={() => setShowForm(true)}
                        className="shadow-md hover:bg-primary/80 rounded-md bg-primary text-card px-4 py-2 text-sm">
                        Start a trip
                    </button>
                </div>
            ) : ( tab == "hosted" ?
                ownedTrips.map((t) => (
                    <TripCard key={t.id} trip={t} onRefresh={load} canManage={tab === "hosted"} />
                ))
                : joinedTrips.map((t) => (
                    <TripCard key={t.id} trip={t} onRefresh={load} canManage={tab === "hosted"} />
                ))
            )}
            </div>
            {showForm && <StartTrip cancelClick={cancelClick} onCreate={() => {load(); setShowForm(false);}}/>}
        </div>
    );
}

export default TripPageNew;