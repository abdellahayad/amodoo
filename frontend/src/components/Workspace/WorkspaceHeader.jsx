import { startsLabel } from "/src/lib/dates";


export default function WorkspaceHeader({trip}) {
    
    if (!trip) return <p>Loading trip...</p>;
    return (

    <header 
        className="mx-5 flex h-[76px] justify-between items-center"
    >
        <div className="flex gap-3 items-center">
            <a href="/trips">All Trips</a>
            <small className="px-2 py-1 border rounded-full bg-background"
            >{startsLabel(trip)}</small>
        </div>
        <div className="flex gap-3">
            <button className="px-3 py-2 border bg-background shadow-sm rounded-[14px]">
                <a href="/chats" className="text-[black]">Group Chat</a>
            </button>
            <button className="px-3 py-2 border bg-background  shadow-sm rounded-[14px]">
                <a href="#" className="text-[black]">Share</a>
            </button>
        </div>
    </header>
    );
}