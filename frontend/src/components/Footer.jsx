export default function Footer() {
  return (
    <footer className="rounded-t-[32px] bg-[#00401A] px-8 py-[60px] pb-6 text-center text-[#cfd8d4]">

        <div className="mx-auto max-w-[1180px]">

          <div className="mb-2 text-xs font-bold tracking-wide text-[#2fd6a7]">
            Ready?
          </div>

          <h2 className="mx-auto mb-5 max-w-[420px] font-serif text-[30px] font-semibold text-white">
            Your next adventure is waiting.
          </h2>

          <p className="text-[#a9b8b3]">
            Find a trip, start exploring.
          </p>


          <div className="mt-5 flex justify-center gap-3">

            <button className="rounded-full bg-[#2fd6a7] px-[22px] py-3 text-sm font-semibold text-[#05231c]">
              Explore Trips
            </button>

            <button className="rounded-full border border-white/50 bg-transparent px-[22px] py-3 text-sm font-semibold text-white">
              Create a Trip
            </button>

          </div>


          <div className="my-10 flex flex-wrap justify-center gap-[30px] text-[13px]">

            <span>Home</span>
            <span>Trips</span>
            <span>Groups</span>
            <span>About</span>
            <span>Contact</span>

          </div>


          <div className="flex flex-wrap justify-between gap-2 border-t border-white/15 pt-[18px] text-xs">

            <span>
              © 2026 WanderMatch. All rights reserved.
            </span>

            <span>
              Privacy Policy · Terms of Service
            </span>

          </div>

        </div>

      </footer>
  );
}

