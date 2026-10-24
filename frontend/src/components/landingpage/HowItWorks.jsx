export default function HowItWorks() {
  return (
    <section className="px-8 py-[70px]">
      <div className="mx-auto max-w-[1180px]">

        <div className="mb-11 flex flex-wrap justify-between gap-10">
          <div>
            <div className="mb-2 text-xs font-bold tracking-wide text-[#17b98d]">
              How it works
            </div>

            <h2 className="max-w-[480px] font-serif text-[32px] font-semibold">
              From discovering a trip to living the adventure.
            </h2>
          </div>

          <p className="max-w-[340px] text-sm text-[#5c6b66]">
            It's simple. Find a trip, join a group, plan together
            and make unforgettable memories.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-[18px]">

          <div className="min-w-[200px] flex-1 rounded-[14px] border border-[#e4e1d8] bg-white p-[26px]">
            <div className="mb-4 flex h-[26px] w-[26px] items-center justify-center rounded-full bg-[#17b98d] text-[11px] text-white">
              01
            </div>
            <h3 className="mb-1.5 font-serif text-base font-semibold">
              Discover
            </h3>
            <p className="m-0 text-[13px] text-[#5c6b66]">
              Browse trips and travel groups around the world.
            </p>
          </div>

          <div className="text-xl text-[#b8c2bd]">→</div>

          <div className="min-w-[200px] flex-1 rounded-[14px] border border-[#e4e1d8] bg-white p-[26px]">
            <div className="mb-4 flex h-[26px] w-[26px] items-center justify-center rounded-full bg-[#17b98d] text-[11px] text-white">
              02
            </div>
            <h3 className="mb-1.5 font-serif text-base font-semibold">
              Choose
            </h3>
            <p className="m-0 text-[13px] text-[#5c6b66]">
              Find a trip that matches your destination.
            </p>
          </div>

          <div className="text-xl text-[#b8c2bd]">→</div>

          <div className="min-w-[200px] flex-1 rounded-[14px] border border-[#e4e1d8] bg-white p-[26px]">
            <div className="mb-4 flex h-[26px] w-[26px] items-center justify-center rounded-full bg-[#17b98d] text-[11px] text-white">
              03
            </div>
            <h3 className="mb-1.5 font-serif text-base font-semibold">
              Join
            </h3>
            <p className="m-0 text-[13px] text-[#5c6b66]">
              Request to join a group and meet your fellow travelers.
            </p>
          </div>

          <div className="text-xl text-[#b8c2bd]">→</div>

          <div className="min-w-[200px] flex-1 rounded-[14px] border border-[#e4e1d8] bg-white p-[26px]">
            <div className="mb-4 flex h-[26px] w-[26px] items-center justify-center rounded-full bg-[#17b98d] text-[11px] text-white">
              04
            </div>
            <h3 className="mb-1.5 font-serif text-base font-semibold">
              Travel
            </h3>
            <p className="m-0 text-[13px] text-[#5c6b66]">
              Plan together and enjoy the journey.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}