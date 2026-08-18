import React from 'react'
import client from './client'

export const getTripMember = () =>{
    return client.get('/trips/1/members/').then((res)=>res.data);
}