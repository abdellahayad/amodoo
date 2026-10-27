export default function FAQ() {
  return (
    <section className="bg-[#e7efe9] py-[70px]">
      <div className="mx-auto max-w-[1180px]">

        <div className="mb-2 text-xs font-bold tracking-wide text-[#17b98d]">
          FAQ
        </div>

        <h2 className="mb-[30px] font-serif text-[28px] font-semibold">
          Frequently asked questions.
        </h2>

        <div className="grid grid-cols-1 gap-x-10 gap-y-3.5 md:grid-cols-2">

          <div className="flex justify-between border-b border-[#e4e1d8] py-3.5 text-sm">
            <span>How do I join a trip?</span>
            <span className="text-[#5c6b66]">⌄</span>
          </div>

          <div className="flex justify-between border-b border-[#e4e1d8] py-3.5 text-sm">
            <span>Can I chat with other members?</span>
            <span className="text-[#5c6b66]">⌄</span>
          </div>

          <div className="flex justify-between border-b border-[#e4e1d8] py-3.5 text-sm">
            <span>Can I create my own travel group?</span>
            <span className="text-[#5c6b66]">⌄</span>
          </div>

          <div className="flex justify-between border-b border-[#e4e1d8] py-3.5 text-sm">
            <span>How are trip organizers different from members?</span>
            <span className="text-[#5c6b66]">⌄</span>
          </div>

          <div className="flex justify-between border-b border-[#e4e1d8] py-3.5 text-sm">
            <span>Can I leave a group after joining?</span>
            <span className="text-[#5c6b66]">⌄</span>
          </div>

          <div className="flex justify-between border-b border-[#e4e1d8] py-3.5 text-sm">
            <span>Can I make my trip private?</span>
            <span className="text-[#5c6b66]">⌄</span>
          </div>

          <div className="flex justify-between border-b border-[#e4e1d8] py-3.5 text-sm">
            <span>Who can see my trip?</span>
            <span className="text-[#5c6b66]">⌄</span>
          </div>

        </div>
      </div>
    </section>
  );
}