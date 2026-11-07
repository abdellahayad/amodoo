import Stats from "./Stats";
import { Link } from 'react-router-dom'

export default function Hero() {
  return (
    <section
      className="
        relative
        bg-[url('/public/grouptravel1.jpg')]
        bg-cover
        bg-center
        pb-14
        text-white
      "
    >
      <div className="mx-auto max-w-[1180px] px-8">
        <div className="flex flex-wrap items-start gap-10 pt-[70px]">
          <div className="min-w-[280px] flex-1">
            <h1 className="font-serif text-[44px] font-semibold leading-[1.1]">
              Find your next
              <br />
              adventure. <span className="text-[#2fd6a7]">Together.</span>
            </h1>

            <p className="mb-[26px] mt-4 max-w-[420px] text-[15px] text-[#dfe6e2]">
              Discover trips, join travel groups, and explore the world with
              people heading the same way.
            </p>

            <div className="flex gap-3">
              <button className="inline-flex items-center gap-2 rounded-full bg-[#2fd6a7] px-[22px] py-3 text-sm font-semibold  transition hover:bg-[#17b98d]">
                <Link className="text-[#05231c]" to="/discover">Explore Trips</Link>
              </button>

              <button className="inline-flex items-center gap-2 rounded-full border border-white/50 bg-transparent px-[22px] py-3 text-sm font-semibold text-white transition hover:bg-white/10">
                <Link  to="/trips">Create a Trip</Link>
              </button>
            </div>
          </div>
        </div>

        {/* searchbar ghankhlih bhal haka tal mn b3d
        <div className="mt-[38px] h-[100px] w-full rounded-[24px] bg-red-500">
            searchbar
        </div> */}

        {/* remove state untile add the trip in the backend */}
        {/* <Stats /> */}
      </div>
    </section>
  );
}
