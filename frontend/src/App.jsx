import { useEffect, useState } from 'react';
import TripsPage from './features/trips/TripList';
import TripsItinerary from './features/trips/TripsItinerary';
import TripsMember from './features/trips/TripsMembers';
import {Link,Routes,Route} from 'react-router-dom'

function App() {
  return (
    <div>

      <header>
            <ul>
              {/* <li><Link to="/trips">Trips</Link></li> */}
              {/* <li><Link to="/trips-itinerary">Trip-itinerary</Link></li>
              <li><Link to="/trips-member">Trip-member</Link></li> */}
            </ul>
      </header>
         <Routes>
          <Route path="/trips/:userId" element={<TripsPage />} />
          {/* <Route path="/trips-itinerary" element={<TripsItinerary />} />
          <Route path="/trips-member" element={<TripsMember />} /> */}
      </Routes>
    </div>

  );
}

export default App;
