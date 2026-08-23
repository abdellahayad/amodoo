import { useEffect, useState } from 'react';
import {getTrip, getTripStats} from '../../api/Trips'
import { data } from 'react-router-dom';
import { useParams } from 'react-router-dom';


export default function TripList() {
  const [trips, setTrips] = useState([]);
  const [stats, setStats] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState('hosting');
  const {userId} = useParams();

  useEffect(() => {
    getTrip(userId)
      .then((data) => setTrips(data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    getTripStats(userId)
    .then((data) => setStats(data))
    .catch((err) => setError(err.message))
    .finally(() =>setLoading(false));
  }, []);

  if (loading) return <p>Loading trips…</p>;
  if (error) return <p style={{ color: 'red' }}>Error: {error}</p>;

  const tabBase = 'flex items-center gap-2.5 h-[50px] px-5 rounded-[13px] border transition-colors';
  const tabOn   = 'bg-linear-to-b from-primary/35 to-primary/15 border-primary/55 text-cream';
  const tabOff  = 'border-transparent text-muted hover:bg-cream/5';

  const statCard  = 'flex flex-col gap-2 px-[18px] py-4 rounded-[17px] border border-cream/10 ' +
                    'bg-[linear-gradient(178deg,rgba(247,244,237,.058),rgba(247,244,237,.02))] ' +
                    'shadow-[inset_0_1px_0_rgba(247,244,237,.06),0_16px_34px_-28px_rgba(0,0,0,.85)]';
  const statLabel = 'font-mono text-2xs leading-none tracking-[.18em] text-cream/40';
  const statValue = 'font-display text-xl leading-none';
  const statUnit  = 'text-[11.5px] leading-[1.3] text-cream/45';

  const nextDeparture = () => {
    const today = new Date();
    const TripDepature = trips.data.start_date;
    
    const CurrentDateStr = Date.parse(today);
    const DateStr = Date.parse(TripDepature);

    const diff = DateStr - CurrentDateStr;
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    return days;
  }


  return (
    <main>
      <div>
        <div className='flex items-start justify-between gap-10 mb-[38px]'>
          <div className="pt-1">
            <div className="flex items-center gap-[9px] mb-3.5">
              <span className="w-[22px] h-[1px] bg-primary"></span>
              <span className='font-mono text-2xs tracking-widest text-primary'>YOUR TRAVEL WORKSPACE</span>
            </div>
            <h1 className="text-3xl leading-none mb-2.5">Trips</h1>
            <p className="text-md font-light leading-normal text-muted">Trips you started — manage who joins, plan together, keep everyone moving.</p>
          </div>

          <div className="flex flex-none flex-col gap-[14px]">
            <div className="flex gap-1 p-[5px] rounded-[18px] bg-ink/50 border border-line shadow-[inset_0_1px_2px_rgba(0,0,0,.45)]">
              <button onClick={() => setTab('all')} className={`${tabBase} ${tab === 'all' ? tabOn : tabOff}`}>
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round">
                  <rect x="3.6" y="4.4" width="7" height="7" rx="1.8" /><rect x="13.4" y="4.4" width="7" height="7" rx="1.8" />
                  <rect x="3.6" y="12.6" width="7" height="7" rx="1.8" /><rect x="13.4" y="12.6" width="7" height="7" rx="1.8" />
                </svg>
                <span className="text-base font-semibold tracking-tight">All trips</span>
                <span className={`font-mono text-sm ${tab === 'all' ? 'text-cream/50' : 'text-cream/35'}`}>6</span>
              </button>
              <button onClick={() => setTab('hosting')} className={`${tabBase} ${tab === 'hosting' ? tabOn : tabOff}`}>
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round">
                  <path d="M12 21.2s6.4-5.9 6.4-10.6a6.4 6.4 0 1 0-12.8 0C5.6 15.3 12 21.2 12 21.2z" /><circle cx="12" cy="10.4" r="2.3" />
                </svg>
                <span className="text-base font-semibold tracking-tight">Trips I host</span>
                <span className="flex items-center justify-center min-w-5 h-5 px-1.5 rounded-full bg-primary text-cream text-xs font-semibold">3</span>
              </button>
              <button onClick={() => setTab('joined')} className={`${tabBase} ${tab === 'joined' ? tabOn : tabOff}`}>
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round">
                  <circle cx="9.6" cy="9.2" r="3.2" /><path d="M3.8 19a5.8 5.8 0 0 1 11.6 0" />
                  <path d="M16.2 6.4a3 3 0 0 1 0 5.8" /><path d="M17.4 14.4a5.6 5.6 0 0 1 3 4.6" />
                </svg>
                <span className="text-base font-semibold tracking-tight">Trips I joined</span>
                <span className={`font-mono text-sm ${tab === 'joined' ? 'text-cream/50' : 'text-cream/35'}`}>3</span>
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className={statCard}>
                <span className={statLabel}>NEXT DEPARTURE</span>
                <span className="flex items-baseline gap-2">
                  <span className={`${statValue} text-cream`}>{nextDeparture()}</span>
                  <span className={statUnit}>days · Chefchaouen</span>
                </span>
              </div>
              <div className={statCard}>
                <span className={statLabel}>TRIPS YOU HAVE</span>
                <span className="flex items-baseline gap-2">
                  <span className={`${statValue} text-accent-light`}>{stats?.total}</span>
                  <span className={statUnit}>{stats?.hosted} hosted · {stats?.joined} joined</span>
                </span>
              </div>
            </div>
          </div>
        </div>


          <div>
            <h2>Trips you are hosting</h2>
            <span></span>
            <span></span>
            <div>
              <button>
                <span></span>
                <span></span>
              </button>
              <button>
                <span></span>
                <span></span>
              </button>
            </div>
          </div>
      </div>
    </main>
  );
}
