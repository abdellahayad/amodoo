import client from './client';

export const getAdminStats = () =>
  client.get('/admin/stats',).then((res) => res.data);

export const getAdminUsers = (params = {}) =>
  client.get('/admin/users', {params} ).then((res) => res.data);

export const deleteAdminUsers = (id) =>
  client.delete(`/admin/users/${id}`).then((res) => res.data);

export const updateAdminUser = (id, payload) =>
  client.put(`/admin/users/${id}`, payload,).then((res) => res.data);

export const banAdminUser = (id, duration) =>
  client.post(`/admin/users/${id}/ban`, { duration },)
    .then((res) => res.data);

export const getAdminTrips = (params = {}) =>
  client.get('/admin/trips',{params} ).then((res) => res.data);

export const deleteAdminTrip = (id) =>
  client.delete(`/admin/trips/${id}`,).then((res) => res.data);

export const getAdminTripMembers = (tripId) =>
  client.get(`/admin/trips/${tripId}/members`,)
    .then((res) => res.data);

export const removeAdminTripMember = (tripId, memberId) =>
  client.delete(`/admin/trips/${tripId}/members/${memberId}`,)
    .then((res) => res.data);

