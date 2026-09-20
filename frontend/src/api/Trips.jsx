import React from 'react'
import client from './client'


export const getTrips = () => {
    return client.get('/trips').then((res) => res.data);
}

export const getTripStats = (userId) => {
    return client.get(`/users/${userId}/trips/stats`).then((res) => res.data);
}

export const createTrip = (userId) => {
    return client.post('/trips', userId).then((res) => res.data);
}

export const uploadTripCover = (tripId, file) => {
    const formData = new FormData();
    formData.append("file", file)
    return client.post(`/trips/${tripId}/files`, formData).then((res) => res.data);
}