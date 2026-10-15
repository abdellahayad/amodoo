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

        {[
          {
            number: "01",
            title: "Discover",
            text: "Browse trips and travel groups around the world.",
          },
          {
            number: "02",
            title: "Choose",
            text: "Find a trip that matches your destination.",
          },
          {
            number: "03",
            title: "Join",
            text: "Request to join a group and meet your fellow travelers.",
          },
          {
            number: "04",
            title: "Travel",
            text: "Plan together and enjoy the journey.",
          },
        ].map((step, index) => (
          <div key={step.number} className="contents">

            <div className="min-w-[200px] flex-1 rounded-[14px] border border-[#e4e1d8] bg-white p-[26px]">

              <div className="mb-4 flex h-[26px] w-[26px] items-center justify-center rounded-full bg-[#17b98d] text-[11px] text-white">
                {step.number}
              </div>

              <h3 className="mb-1.5 font-serif text-base font-semibold">
                {step.title}
              </h3>

              <p className="m-0 text-[13px] text-[#5c6b66]">
                {step.text}
              </p>

            </div>

            {index < 3 && (
              <div className="text-xl text-[#b8c2bd]">
                →
              </div>
            )}

          </div>
        ))}

      </div>

    </div>

  </section>
  );
}

