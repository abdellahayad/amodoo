import client from './client'

// ********* trips
export const getTrips = (userId) => {
    return client.get(`/trips/${userId}`).then((res) => res.data);
}

export const getTrip = (tripId) => {
    return client.get(`/trips/${tripId}`).then((res) => res.data);
}

export const getTripStats = (userId) => {
    return client.get(`/users/${userId}/trips/stats`).then((res) => res.data);
}

export const createTrip = (userId) => {
    return client.post('/trips', userId).then((res) => res.data);
}

export const updateTrip = (tripId, payload) => {
    return client.put(`/trips/${tripId}`, payload).then((res) => res.data);
}

export const deleteTrip = (tripId) => {
    return client.delete(`/trips/${tripId}`).then((res) => res.data);
}
//********* itinerary 
export const getItinerary = (tripId) => {
    return client.get(`trips/${tripId}/itinerary`).then((res) => res.data);
}
//**********members

export const getJoinedTrips = (userId) => {
  return client.get(`/users/${userId}/trips/joined`).then((res) => res.data);
}