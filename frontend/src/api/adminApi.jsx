import client from './client';

const requestConfig = { withCredentials: true };

export const getAdminStats = () =>
  client.get('/admin/stats', requestConfig).then((res) => res.data);

export const getAdminUsers = (params = {}) =>
  client.get('/admin/users', { ...requestConfig, params }).then((res) => res.data);

export const deleteAdminUsers = (id) =>
  client.delete(`/admin/users/${id}`).then((res) => res.data);

export const updateAdminUser = (id, payload) =>
  client.put(`/admin/users/${id}`, payload, requestConfig).then((res) => res.data);

export const banAdminUser = (id, duration) =>
  client.post(`/admin/users/${id}/ban`, { duration }, requestConfig)
    .then((res) => res.data);

export const getAdminTrips = (params = {}) =>
  client.get('/admin/trips', { ...requestConfig, params }).then((res) => res.data);

export const deleteAdminTrip = (id) =>
  client.delete(`/admin/trips/${id}`, requestConfig).then((res) => res.data);

export const getAdminTripMembers = (tripId) =>
  client.get(`/admin/trips/${tripId}/members`, requestConfig)
    .then((res) => res.data);

export const removeAdminTripMember = (tripId, memberId) =>
  client.delete(`/admin/trips/${tripId}/members/${memberId}`, requestConfig)
    .then((res) => res.data);

