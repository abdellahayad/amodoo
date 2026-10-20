import client from './client';

const requestConfig = { withCredentials: true };

export const getAdminStats = () =>
  client.get('/admin/stats', requestConfig).then((response) => response.data);

export const getAdminUsers = (params = {}) =>
  client.get('/admin/users', { ...requestConfig, params }).then((response) => response.data);

export const updateAdminUser = (id, payload) =>
  client.put(`/admin/users/${id}`, payload, requestConfig).then((response) => response.data);

export const deleteAdminUser = (id) =>
  client.delete(`/admin/users/${id}`, requestConfig).then((response) => response.data);

export const getAdminTrips = (params = {}) =>
  client.get('/admin/trips', { ...requestConfig, params }).then((response) => response.data);

export const updateAdminTrip = (id, payload) =>
  client.put(`/admin/trips/${id}`, payload, requestConfig).then((response) => response.data);

export const deleteAdminTrip = (id) =>
  client.delete(`/admin/trips/${id}`, requestConfig).then((response) => response.data);
