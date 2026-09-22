import { Route, Routes } from 'react-router-dom';
import TripsPage from './features/trips/TripList';
import Sidebare from './components/Sidebare';

function App() {
  return (
    <div className="flex min-h-screen">
      <Sidebare />

      <div className="min-w-0 flex-1">
        <Routes>
          <Route path="/trips/:userId" element={<TripsPage />} /> 
          <Route path="*" element={<p className="p-8 text-muted-foreground">Coming soon</p>} />
        </Routes>
      </div>
    </div>
  );
}

export default App;
