import client from './client'


export const getTrips = () => {
    return client.get('/trips').then((res) => res.data);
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

export const getItinerary = (tripId) => {
    return client.get(`trips/${tripId}/itinerary`).then((res) => res.data);
}