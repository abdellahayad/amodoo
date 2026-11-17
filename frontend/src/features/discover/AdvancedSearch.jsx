import axios from "axios";
import cities from '../../../public/data/cities.json'
import { SlidersHorizontal, MapPin, ArrowDownUp, Columns3, Send } from "lucide-react"
export default function AdvancedSearch({ setPageOption, setFechData }) {

    function submitForm(e) {
        e.preventDefault();
        let dest = e.target.destination.value;
        let sort_by = e.target.sort_by.value;
        let trip_cards = e.target.trip_cards.value;
        setPageOption((prev) => { return { page: prev.page, total: trip_cards, sortBy: sort_by, dest: dest } });
        setFechData(true);
    }

    return (
        <div className="  bg-white p-4 gap-2 flex flex-col flex-wrap w-full">
            <div className="flex  items-center gap-5">
                <SlidersHorizontal className="size-13 lg:size-17 bg-accent  rounded-full p-3 md:p-3" />
                <hr className="w-[0.5px] h-10 md:h-12 bg-black/50 "></hr>
                <div>
                    <h2 className="text-lg md:text-2xl">Filter & Search</h2>
                    <p className="text-sm md:text-md">find the trip you want where you want</p>
                </div>
            </div>
            <form method="GET" onSubmit={submitForm}>

                <div className="filters flex-wrap flex sm:flex-col md:flex-row gap-2 rounded-sm ">
                    <div className="filter grow-1 ">
                        <label className="mb-1 flex items-center gap-1 md:text-lg text-md">
                            <MapPin className="inline-block size-[12px] md:size-[16px] " />Destination
                        </label>
                        <select name="destination" className="inline-block w-full rounded-md border-black/10 border px-3 py-1 md:py-2 md:px-4 bg-white block">
                            <option value="all" className="w-30 rounded-md inline-block" >all</option>
                            {
                                cities.map((v) => <option key={v.id} value={v.ville}>{v.ville}</option>)
                            }
                        </select>
                    </div>
                    <div className="filter grow-1 ">
                        <label className="mb-1 flex items-center gap-1 md:text-lg text-md">
                            <ArrowDownUp className="inline-block size-[12px] md:size-[16px] " />Sort By
                        </label>
                        <select name="sort_by" className="inline-block w-full rounded-md border-black/10 border px-3 py-1 md:py-2 md:px-4 bg-white block">

                            <option value="asc" className="w-30 rounded-md inline-block" defaultValue>Oldest to Newest</option>
                            <option value="desc" className="w-30 rounded-md inline-block">Newest to Oldest</option>
                        </select>
                    </div>
                    <div className="filter grow-1 ">
                        <label className="mb-1 flex items-center gap-1 md:text-lg text-md">
                            <Columns3 className="inline-block size-[12px] md:size-[16px] " />Trips Per Page
                        </label>
                        <select name="trip_cards" className="inline-block w-full rounded-md border-black/10 border px-3 py-1 md:py-2 md:px-4 bg-white block">
                            <option value="10" className="w-30 rounded-md inline-block" defaultValue>10</option>
                            <option value="20" className="w-30 rounded-md inline-block">20</option>
                            <option value="30" className="w-30 rounded-md inline-block">30</option>
                        </select>
                    </div>
                </div>
                <button className="block bg-green-100 px-10 py-1 rounded-md mx-auto mt-3 text-md"
                ><Send className="inline-block mr-2" />submit</button>

            </form>
        </div>
    );
}