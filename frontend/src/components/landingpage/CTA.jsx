import { Link } from 'react-router-dom'


export default function CTA() {
  return (
    <section className="px-8 py-[70px]">

      <div className="mx-auto max-w-[1180px]">

        <div className="flex  justify-between rounded-[32px] //bg-[#00401A] //p-[60px] //text-white">

          <div>

            <div className="mb-2 text-xs font-bold tracking-wide text-[#2fd6a7]">
              Create your own trip
            </div>

            <h2 className="max-w-[340px] font-serif text-[30px] font-semibold">
              Can't find the trip you're looking for?
            </h2>

            <p className="mt-3 text-[#5c6b66]">
              Create a group, set your destination, invite other
              travelers and make it happen.
            </p>

            <button className="mt-2.5 rounded-full bg-[#2fd6a7] px-[22px] py-3 text-sm font-semibold">
              <Link className=" text-[#05231c]"  to="/trips">Create a Trip</Link>
            </button>

          </div>
        
          <div className="w-[280px] rounded-[14px] bg-white p-[18px] text-[#0d211c]">

            <label className="mb-1 block text-[11px] text-[#5c6b66]">
              Destination
            </label>

            <input
              placeholder="Where do you want to go?"
              className="mb-2.5 w-full rounded-lg border border-[#e4e1d8] px-2 py-2 text-[13px] outline-none focus:border-[#17b98d]"
            />

            <label className="mb-1 block text-[11px] text-[#5c6b66]">
              Start date
            </label>

            <input
              placeholder="Select date"
              type="date"
              className="mb-2.5 w-full rounded-lg border border-[#e4e1d8] px-2 py-2 text-[13px] outline-none focus:border-[#17b98d]"
            />

            <button className="flex w-full justify-center rounded-full bg-[#2fd6a7] px-4 py-2.5 text-sm font-semibold text-[#05231c]">
              <Link className=" text-[#05231c]"  to="/trips">Create a Trip</Link>
            </button>

          </div>

        </div>

      </div>

    </section>
  );
}

