import { useState, useEffect } from "react";
import axios from 'axios'
import StartTrip from "./StartTrip";
import TripCard from "./TripCard";
import { useAuth } from "../auth/AuthContext";
import { MapPinCheck } from "lucide-react";
import { Navigate } from 'react-router-dom';
import { NavLink } from "react-router-dom";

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

            setTrips(hosted);
            setOwnedTrips(hosted);
            setJoinedTrips(joined);

        } catch (err) {
            toast.error(err.response?.data?.message || "Something Went Wrong");
        }
    }

    useEffect(() => {
        if (user) load();
    }, [user]);

    const cancelClick = () => {
        setShowForm(false)
    }


    const scoped = tab === "hosted" ? ownedTrips : joinedTrips;

    const visible = scoped.filter((t) =>
        status === "all" || t.stat === status
    );

    return (
        <div className="w-full min-w-0 p-4 md:p-6">
            <div className="grid">
                <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between order-3 md:order-1">
                    <p className="text-primary font-mono text-[0.6rem] tracking-[0.2rem] uppercase hidden md:block">Your travel workspace</p>
                    <div className="flex w-full shadow-md bg-gray-300/30 rounded-md md:w-auto mt-3">
                        <button
                            onClick={() => setTab("hosted")}
                            className={`flex-1 whitespace-nowrap px-3 py-1.5 text-xs md:flex-none md:px-4 md:text-sm ${tab === "hosted" ? "shadow-md rounded-md bg-primary text-card" : "bg-card/20"
                                }`}>
                            Trip I Host ({ownedTrips.length})
                        </button>
                        <button
                            onClick={() => setTab("joined")}
                            className={`flex-1 whitespace-nowrap px-3 py-1.5 text-xs md:flex-none md:px-4 md:text-sm ${tab === "joined" ? "shadow-md rounded-md bg-primary text-card" : "bg-card/20"
                                }`}>
                            Trip I Joined ({joinedTrips.length})
                        </button>
                    </div>
                </div>

                <h1 className="mt-3 text-4xl md:mt-2 md:text-5xl lg:text-[3.5rem] order-1 md:order-1">Trips</h1>
                <p className="text-sm text-gray-600/70 md:text-base order-2 md:order-1">Trips you started — manage who joins, plan together, keep everyone moving.</p>
            </div>
            <div className="mt-8 flex flex-col gap-3 border-b-1 pb-3 md:mt-10 md:flex-row md:items-center md:justify-between">
                <h1 className="text-2xl font-bold md:text-[2rem]">Your Trips</h1>
                <div className="flex min-w-0 flex-col gap-3 md:flex-row md:items-center md:gap-3.5 rounded-md">
                    {/* Start Trip moves above the filters on mobile, back to the end from sm */}
                    <button
                        className="order-first w-full shadow-md hover:bg-primary/80 rounded-md bg-primary text-card px-4 py-2 text-sm md:order-last md:ml-3.5 md:w-auto"
                        onClick={() => { setShowForm(true) }}>
                        Start Trip
                    </button>
                    <div className="grid w-full grid-cols-4 shadow-md p-1 bg-gray-300/30 rounded-md md:flex md:w-auto">
                        <button
                            onClick={() => setStatus("all")}
                            className={`px-2 py-1.5 text-xs rounded-l-md md:px-4 md:text-sm ${status === "all" ? "shadow-md rounded-md bg-primary/10  text-primary" : ""
                                }`}>
                            All
                        </button>
                        <button
                            onClick={() => setStatus("planning")}
                            className={`px-2 py-1.5 text-xs md:px-4 md:text-sm ${status === "planning" ? "shadow-md rounded-md bg-primary/10  text-primary" : ""
                                }`}>
                            Planning
                        </button>
                        <button
                            onClick={() => setStatus("confirmed")}
                            className={`px-2 py-1.5 text-xs md:px-4 md:text-sm ${status === "confirmed" ? "shadow-md rounded-md bg-primary/10  text-primary" : ""
                                }`}>
                            Confirmed
                        </button>
                        <button
                            onClick={() => setStatus("past")}
                            className={`px-2 py-1.5 text-xs rounded-r-md md:px-4 md:text-sm ${status === "past" ? "shadow-md rounded-md bg-primary/10 text-primary" : ""
                                }`}>
                            Past
                        </button>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-4 md:gap-[2rem] mt-6 pb-[3.5rem] md:pb-0">

                {visible.length === 0 ? (
                    <div className="col-span-full flex min-h-[300px] flex-col items-center justify-center gap-2 rounded-lg border border-dashed text-center">
                        <MapPinCheck />
                        <h2>No trips here yet</h2>
                       

                        {(tab === "hosted") ?  (
                            <button
                                onClick={() => setShowForm(true)}
                                className="shadow-md hover:bg-primary/80 rounded-md bg-primary text-card px-4 py-2 text-sm"
                            >
                                Start a trip
                            </button>
                        ) : (
                            <NavLink to={`/discover`}
                                onClick={() => setShowForm(true)} // nzid nav link 
                                className="shadow-md hover:bg-primary/80 rounded-md bg-primary text-card px-4 py-2 text-sm"
                            >
                                Join a trip
                            </NavLink > 
                        )}
                    </div>
                ) : (
                    visible.map((t) => (
                        <TripCard
                            key={t.id}
                            trip={t}
                            onRefresh={load}
                            canManage={tab === "hosted"}
                        />
                    ))
                )}
                
            </div>
            {showForm && <StartTrip cancelClick={cancelClick} onCreate={() => { load(); setShowForm(false); }} />}
        </div>
    );
}

export default TripPageNew;