import React from 'react'
import client from './client'


export const getTrip = () => {
    return client.get('/trips').then((res) => res.data);
}