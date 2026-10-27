export default function Features() {
  return (
    <section className="mx-4 rounded-[32px] bg-[#e7efe9] px-4 py-[40px]">

  <div className="mx-auto max-w-[1180px]">

    <div className="mb-2 text-xs font-bold tracking-wide text-[#17b98d]">
      Our features
    </div>

    <h2 className="mb-[30px] font-serif text-[32px] font-semibold">
      Everything you need for your trip.
    </h2>


    <div className="flex items-center">

      <div className="grid min-w-[280px] flex-1 gap-[26px] sm:grid-cols-2">

        <div className="flex gap-3">
          <div className="flex items-start">
            🗺️
          </div>
          <div>
            <h4 className="mb-1 text-sm font-semibold">Trip planning</h4>
            <p className="m-0 text-[12.5px] text-[#5c6b66]">
              Organize destinations and activities.
            </p>
          </div>
        </div>

        <div className="flex gap-3">
          <div className="flex items-start">
            📅
          </div>
          <div>
            <h4 className="mb-1 text-sm font-semibold">Trip dates</h4>
            <p className="m-0 text-[12.5px] text-[#5c6b66]">
              Keep everyone synchronized.
            </p>
          </div>
        </div>

        <div className="flex gap-3">
          <div className="flex items-start">
            👥
          </div>
          <div>
            <h4 className="mb-1 text-sm font-semibold">Travel groups</h4>
            <p className="m-0 text-[12.5px] text-[#5c6b66]">
              Create or join a group.
            </p>
          </div>
        </div>

        <div className="flex gap-3">
          <div className="flex items-start">
            🔔
          </div>
          <div>
            <h4 className="mb-1 text-sm font-semibold">Notifications</h4>
            <p className="m-0 text-[12.5px] text-[#5c6b66]">
              Stay updated about your group.
            </p>
          </div>
        </div>

        <div className="flex gap-3">
          <div className="flex items-start">
            💬
          </div>
          <div>
            <h4 className="mb-1 text-sm font-semibold">Group chat</h4>
            <p className="m-0 text-[12.5px] text-[#5c6b66]">
              Talk with everyone in your trip.
            </p>
          </div>
        </div>

        <div className="flex gap-3">
          <div className="flex items-start">
            🔎
          </div>
          <div>
            <h4 className="mb-1 text-sm font-semibold">Search</h4>
            <p className="m-0 text-[12.5px] text-[#5c6b66]">
              Find trips by destination, date, etc.
            </p>
          </div>
        </div>

      </div>


      {/* find trip imag ola chi haja */}
      <div className="flex min-w-[150px] min-h-[250px] flex-1 bg-[red]">
      </div>

    </div>

  </div>

</section>
  );
}

