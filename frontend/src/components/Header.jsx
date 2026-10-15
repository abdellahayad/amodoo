export default function Header() {
  return (
    <header className="w-full bg-white border-b border-[#e4e1d8]">
  <div className="mx-auto max-w-[1180px] px-8">
    <nav className="flex h-[76px] items-center justify-between">

      <a
        href="/"
        className="flex items-center gap-2 font-serif text-[20px] font-bold"
      >
        WanderMatch
      </a>

      <div className="hidden items-center gap-8 text-sm md:flex">
        <a
          href="/"
          className="transition-colors hover:text-[#17b98d]"
        >
          Home
        </a>

        <a
          href="/"
          className="transition-colors hover:text-[#17b98d]"
        >
          Trips
        </a>

        <a
          href="/"
          className="transition-colors hover:text-[#17b98d]"
        >
          Groups
        </a>

        <a
          href="/"
          className="transition-colors hover:text-[#17b98d]"
        >
          About
        </a>
      </div>

      <div className="flex items-center gap-3 text-sm">
        <a
          href="/login"
          className="font-medium transition-colors hover:text-[#17b98d]"
        >
          Log in
        </a>

        <a
          href="/register"
          className="inline-flex items-center justify-center rounded-full bg-[#2fd6a7] px-[22px] py-3 font-semibold text-[#05231c] transition hover:bg-[#17b98d]"
        >
          Sign up
        </a>
      </div>

    </nav>
  </div>
</header>
  );
}

