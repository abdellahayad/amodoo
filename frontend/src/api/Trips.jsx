import client from "./client";
import axios from "axios";

export const getItinerary = (tripId) => {
  return client.get(`/trips/${tripId}/itinerary`).then((res) => res.data);
};
export const createItineraryItem = (tripId, payload) => {
  return client
    .post(`/trips/${tripId}/itinerary`, payload)
    .then((res) => res.data);
};
export const updateItineraryItem = (tripId, itemId, payload) => {
  return client
    .put(`/trips/${tripId}/itinerary/${itemId}`, payload)
    .then((res) => res.data);
};
export const deleteItineraryItem = (tripId, itemId) => {
  return client
    .delete(`/trips/${tripId}/itinerary/${itemId}`)
    .then((res) => res.data);
};
export const getTripMembers = (tripId) => {
  return client.get(`/trips/${tripId}/members`).then((res) => res.data);
};

export const addTripMember = (tripId, payload) => {
  const UserInvite = { opperation: "add", email: payload.email, role: payload.role, tripId: tripId };
  return axios.post(`/api/trip/invite`, { UserInvite }).then((res) => res.data);
};
export const acceptTripMember = (tripId, memberId, payload) => {
  const UserInvite = { opperation: "accept", userId: memberId, role: payload.role, tripId: tripId };
  console.log(payload)

  return axios.put(`/api/trip/invite/0`, { UserInvite }).then((res) => res.data);
};

export const updateTripMember = (tripId, memberId, payload) => {
  const UserInvite = { opperation: "editRole", userId: memberId, role: payload.role, tripId: tripId };

  return axios.put(`/api/trip/invite/0`, { UserInvite }).then((res) => res.data);

};
export const removeTripMember = (tripId, memberId) => {
  return axios.delete(`/api/trip/invite/${tripId}/${memberId}`);
}
export const getTrip = (tripId) => {
  return client.get(`/trips/${tripId}`).then((res) => res.data);
}
