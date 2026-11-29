import { Link, useNavigate } from "react-router-dom";
import { CalendarDays, MapPin, Search } from "lucide-react";
import cities from "../../data/cities.json";

export default function Hero() {
  const navigate = useNavigate();

  const handleSearch = (event) => {
    event.preventDefault();
    navigate('/discover');
  };

  return (
    <section className="relative bg-[url('/public/images/image.png')]  bg-cover bg-center pb-14 text-white">
      <div className="mx-auto max-w-[1180px] px-8">
        <div className="flex flex-wrap items-start gap-10 pt-[70px]">
          <div className="min-w-[280px] flex-1">
            <h1 className="font-serif text-[44px] font-semibold leading-[1.1]">
              Find your next
              <br />
              adventure. <span className="text-[#2fd6a7]">Together.</span>
            </h1>

            <p className="mb-[26px] mt-4 max-w-[420px] text-[15px] text-[#dfe6e2]">
              Discover trips, join travel groups, and explore the world with people heading the same way.
            </p>

            <div className="flex gap-3">
              <Link
                to="/discover"
                className="inline-flex items-center gap-2 rounded-full bg-[#2fd6a7] px-[22px] py-3 text-sm font-semibold text-[#05231c] transition hover:bg-[#17b98d]"
              >
                Explore Trips
              </Link>

              <Link
                to="/trips"
                className="inline-flex items-center gap-2 rounded-full border border-white/50 px-[22px] py-3 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                Create a Trip
              </Link>
            </div>
          </div>
        </div>

        <form
          onSubmit={handleSearch}
          className="mt-[38px] flex flex-col gap-3 rounded-[24px] bg-white p-3 text-slate-800 shadow-lg md:flex-row md:items-center"
        >
          <label className="flex flex-1 items-center gap-3 rounded-2xl px-4 py-3 hover:bg-slate-50">
            <MapPin size={20} className="shrink-0 text-[#20966d]" />
            <span className="flex w-full flex-col">
              <span className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">City</span>
              <select className="w-full bg-transparent text-sm outline-none">
                <option value="">All cities</option>
                {cities.map((c) => (
                  <option key={c.id} value={c.ville}>
                    {c.ville}
                  </option>
                ))}
              </select>
            </span>
          </label>

          <span className="hidden h-10 w-px bg-slate-200 md:block" />
          <label className="flex flex-1 items-center gap-3 rounded-2xl px-4 py-3 hover:bg-slate-50">
            <CalendarDays size={20} className="shrink-0 text-[#20966d]" />
            <span className="flex w-full flex-col">
              <span className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">When</span>
              <input
                type="date"
                min={new Date().toISOString().slice(0, 10)}
                className="w-full bg-transparent text-sm outline-none"
              />
            </span>
          </label>

          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 rounded-2xl bg-[#20966d] px-8 py-4 text-sm font-semibold text-white transition hover:bg-[#187b58]"
          >
            <Search size={18} />
            Search
          </button>
        </form>
      </div>
    </section>
  );
}