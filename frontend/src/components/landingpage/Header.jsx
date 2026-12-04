import { Link } from 'react-router-dom';
import Logo from './Logo';

export default function Header() {
  return (
    <header className="w-full bg-white border-b border-[#e4e1d8]">
      <div className="mx-auto max-w-[1180px] px-8">
        <nav className="flex h-[76px] items-center justify-between ">

          <div className="flex h-[76px] items-center justify-between gap-7">

            <Logo color="text-black"/>
          </div>

          <div className="items-center gap-8 text-sm md:flex">
            <Link
              href="/"
              className="hidden md:block transition-colors hover:text-[#17b98d]"
            >
              Home
            </Link>

            <Link to="/trips" className="hidden md:block transition-colors hover:text-[#17b98d]">
              Trips
            </Link>

            <Link to="/discover" className="hidden md:block transition-colors hover:text-[#17b98d]">
              Groups
            </Link>

            <Link to="/about" className="hidden md:block transition-colors hover:text-[#17b98d]">
              About
            </Link>
          </div>

          <div className="flex items-center gap-3 text-sm">
            <Link
              to="/login"
              className="font-medium transition-colors hover:text-[#17b98d]"
            >
              Log in
            </Link>

            <Link
              to="/register"
              className="inline-flex items-center justify-center rounded-full bg-[#2fd6a7] px-5 py-3 font-semibold text-white transition hover:bg-[#17b98d]"
            >
              Sign up
            </Link>
          </div>

        </nav>
      </div>
    </header>
  );
}
