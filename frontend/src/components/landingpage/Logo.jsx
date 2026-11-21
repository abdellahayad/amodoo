import { Link } from 'react-router-dom';

export default function Logo({
  to = '/',
  textSize = 'text-xl',
  color = 'text-white',
}) {
  return (
    <Link
      to={to}
      className={`inline-flex items-center font-bold tracking-tight mb-2 ${color} ${textSize} `}
    >
      Wander<span className="text-[#2fd6a7]">Match</span>
    </Link>
  );
}