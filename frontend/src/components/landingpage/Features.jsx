
export default function Features() {
  return (
    <section className="mx-3 sm:mx-4 rounded-[24px] sm:rounded-[32px] bg-[#e7efe9] px-5 sm:px-8 lg:px-10 py-8 sm:py-10 lg:py-14">

      <div className="mx-auto max-w-[1180px]">

        <div className="mb-2 text-xs font-bold tracking-wide text-[#17b98d]">
          Our features
        </div>

        <h2 className="mb-8 font-serif text-[26px] leading-tight font-semibold sm:text-[32px] lg:text-[36px]">
          Everything you need for your trip.
        </h2>

        <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:gap-10">

          <div className="grid w-full grid-cols-1 gap-6 sm:grid-cols-2 lg:flex-1">

            <div className="flex gap-3">
              <span className="shrink-0 text-xl">🗺️</span>
              <div>
                <h4 className="mb-1 text-sm font-semibold">Trip planning</h4>
                <p className="m-0 text-[12.5px] text-[#5c6b66]">
                  Organize destinations and activities.
                </p>
              </div>
            </div>

            <div className="flex gap-3">
              <span className="shrink-0 text-xl">📅</span>
              <div>
                <h4 className="mb-1 text-sm font-semibold">Trip dates</h4>
                <p className="m-0 text-[12.5px] text-[#5c6b66]">
                  Keep everyone synchronized.
                </p>
              </div>
            </div>

            <div className="flex gap-3">
              <span className="shrink-0 text-xl">👥</span>
              <div>
                <h4 className="mb-1 text-sm font-semibold">Travel groups</h4>
                <p className="m-0 text-[12.5px] text-[#5c6b66]">
                  Create or join a group.
                </p>
              </div>
            </div>

            <div className="flex gap-3">
              <span className="shrink-0 text-xl">🔔</span>
              <div>
                <h4 className="mb-1 text-sm font-semibold">Notifications</h4>
                <p className="m-0 text-[12.5px] text-[#5c6b66]">
                  Stay updated about your group.
                </p>
              </div>
            </div>

            <div className="flex gap-3">
              <span className="shrink-0 text-xl">💬</span>
              <div>
                <h4 className="mb-1 text-sm font-semibold">Group chat</h4>
                <p className="m-0 text-[12.5px] text-[#5c6b66]">
                  Talk with everyone in your trip.
                </p>
              </div>
            </div>

            <div className="flex gap-3">
              <span className="shrink-0 text-xl">🔎</span>
              <div>
                <h4 className="mb-1 text-sm font-semibold">Search</h4>
                <p className="m-0 text-[12.5px] text-[#5c6b66]">
                  Find trips by destination, date, etc.
                </p>
              </div>
            </div>

          </div>

          <div className="w-full lg:w-[42%] lg:shrink-0">
            <img
              className="h-auto max-h-[340px] w-full rounded-[20px] object-cover shadow sm:rounded-[25px]"
              alt="WanderMatch workspace"
              src="public/images/workspace.png"
            />
          </div>

        </div>
      </div>
    </section>
  );
}
