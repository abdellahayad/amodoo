import axios from "axios";
import cities from '../../data/cities.json'
import SearchBar from "../../components/utiles/Searchbar";
import { useState } from "react"
import { SlidersHorizontal, MapPin, ArrowDownUp, Columns3, Search } from "lucide-react"
export default function AdvancedSearch({ setPageOption, setFechData }) {
    const [search, setSearch] = useState("");


    function submitForm(e) {
        e.preventDefault();
        let dest = e.target.destination.value;
        let sort_by = e.target.sort_by.value;
        let trip_cards = e.target.trip_cards.value;
        const cleanSearch = typeof search === "string"
            ? encodeURIComponent(search.trim())
            : "";

        setPageOption((prev) => { return { page: 1, total: trip_cards, sortBy: sort_by, dest: dest, search: cleanSearch } });
        setFechData(true);
    }
    return (
        <div className=" bg-white   p-4 gap-2 flex flex-col flex-wrap w-full rounded-md">
            <form method="GET" onSubmit={submitForm}>
                <div className="mb-4">
                    <SearchBar
                        search={search}
                        onSearchChange={setSearch}
                        placeholder="Search trips by title..."
                    />
                </div>
                <div className="filters  flex flex-wrap flex-col md:flex-row gap-2 rounded-sm  w-100px">
                    <div className="filter lg:w-[calc(100%/3-16px/3)]  md:w-[calc(50%-4px)]">
                        <label className="mb-1 flex items-center gap-1  text-md">
                            <MapPin className="inline-block size-[12px] md:size-[16px] " />Destination
                        </label>
                        <select name="destination" className="bg-slate-50 hover:bg-slate-200  inline-block w-full rounded-xl border-black/10 border px-3 py-1 md:py-2 md:px-4 ">
                            <option value="all" className="w-30 rounded-md inline-block" >all</option>
                            {
                                cities.map((v) => <option key={v.id} value={v.ville}>{v.ville}</option>)
                            }
                        </select>
                    </div>
                    <div className="filter lg:w-[calc(100%/3-16px/3)] md:w-[calc(50%-4px)]">
                        <label className="mb-1 flex items-center gap-1  text-md">
                            <ArrowDownUp className="inline-block size-[12px] md:size-[16px] " />Sort By
                        </label>
                        <select name="sort_by" className="bg-slate-50 hover:bg-slate-200  inline-block w-full rounded-xl border-black/10 border px-3 py-1 md:py-2 md:px-4 ">

                            <option value="asc" className="w-30 rounded-md inline-block" defaultValue>Oldest to Newest</option>
                            <option value="desc" className="w-30 rounded-md inline-block">Newest to Oldest</option>
                        </select>
                    </div>

                    <div className="filter lg:w-[calc(100%/3-16px/3)]  md:w-[calc(50%-4px)]">
                        <label className="mb-1 flex items-center gap-1  text-md">
                            <Columns3 className="inline-block size-[12px] md:size-[16px] " />Trips Per Page
                        </label>
                        <select name="trip_cards" className="bg-slate-50 hover:bg-slate-200  inline-block w-full rounded-xl border-black/10 border px-3 py-1 md:py-2 md:px-4 ">
                            <option value="10" className="w-30 rounded-md inline-block" defaultValue>10</option>
                            <option value="20" className="w-30 rounded-md inline-block">20</option>
                            <option value="30" className="w-30 rounded-md inline-block">30</option>
                        </select>
                    </div>
                    <button className=" hover:bg-primary/90 hover:shadow-md transition-all duration-200 border md:mt-auto lg:ml-auto lg:w-auto lg:px-7 md:w-[calc(50%-4px)] block bg-primary text-white  py-1 rounded-xl  w-full text-md">
                        <Search className="inline-block mr-2" />Apply Filters
                    </button>

                </div>
            </form>
        </div>
    );

}