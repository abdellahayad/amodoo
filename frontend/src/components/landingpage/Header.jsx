import { Link } from 'react-router-dom';
import Logo from './Logo';

export default function Header() {
  return (
    <header className="w-full border-b border-[#e4e1d8] bg-white">
      <div className="mx-auto max-w-[1180px] px-5 sm:px-8">
        <nav className="flex h-[76px] items-center justify-between">

          <Logo
            textSize="text-lg"
            className="font-serif"
            color="text-black"
          />

          <div className="hidden items-center gap-8 text-sm md:flex">
            <Link to="/" className="transition-colors hover:text-[#17b98d]">
              Home
            </Link>

            <Link to="/trips" className="transition-colors hover:text-[#17b98d]">
              Trips
            </Link>

            <Link to="/discover" className="transition-colors hover:text-[#17b98d]">
              Groups
            </Link>

            <Link to="/about" className="transition-colors hover:text-[#17b98d]">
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
