import Logo from './Logo';
import { Link } from 'react-router-dom';

const footerLinks = {
  Explore: [
    { label: 'Discover Trips', to: '/discover' },
    { label: 'Travel Groups', to: '/discover' },
  ],
  Account: [
    { label: 'My Trips', to: '/trips' },
    { label: 'Create a Trip', to: '/trips' },
    { label: 'Profile', to: '/profile' },
  ],
  Legal: [
    { label: 'Privacy Policy', to: '/privacy-policy' },
    { label: 'Terms of Service', to: '/terms-of-service' },
  ],
};

export default function Footer() {
  return (
    <footer className="mt-12 rounded-t-[28px] bg-[#00401A] px-5 py-10 text-[#cfd8d4] sm:px-8 sm:py-12">

      <div className="mx-auto max-w-[1180px]">

        <div className="grid grid-cols-2 gap-8 sm:grid-cols-2 lg:grid-cols-4">

          <div className="col-span-2 lg:col-span-1">
            <Logo />

            <p className="mt-3 max-w-[260px] text-sm leading-6 text-[#a9b8b3]">
              Discover new places, connect with travelers, and make every
              journey unforgettable.
            </p>
          </div>

          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h3 className="mb-4 text-sm font-semibold text-white">
                {title}
              </h3>

              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.to}
                      className="text-sm text-[#a9b8b3] transition hover:text-[#2fd6a7]"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

        </div>


        <div className="mt-10 flex flex-col gap-3 border-t border-white/20 pt-6 text-xs text-[#a9b8b3] sm:flex-row sm:items-center sm:justify-between">

          <p>
            © {new Date().getFullYear()} WanderMatch. All rights reserved.
          </p>

          <p>
            Made for travelers, by travelers.
          </p>

        </div>

      </div>
    </footer>
  );
}
