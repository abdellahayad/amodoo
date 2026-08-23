import React from 'react'
import client from './client'


export const getTrip = (userId) => {
    return client.get(`/trips/${userId}`).then((res) => res.data);
}

export const getTripStats = (userId) => {
    return client.get(`/users/${userId}/trips/stats`).then((res) => res.data);
}