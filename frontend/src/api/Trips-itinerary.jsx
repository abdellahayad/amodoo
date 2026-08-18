import React from 'react'
import client from './client'

export const getTripsItinerary = () => {
  return client.get('/trips/1/itinerary/').then((res)=>res.data);
}

