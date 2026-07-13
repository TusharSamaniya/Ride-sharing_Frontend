import client from './client';

// RideRequestDto: pickupLatitude, pickupLongitude, pickupAddress,
// dropoffLatitude, dropoffLongitude, dropoffAddress
export const requestRide = (payload) => client.post('/api/rides/request', payload).then((r) => r.data);

export const getMyRides = () => client.get('/api/rides/my-rides').then((r) => r.data);

export const getRideById = (id) => client.get(`/api/rides/${id}`).then((r) => r.data);

export const acceptRide = (id) => client.put(`/api/rides/${id}/accept`).then((r) => r.data);

export const startRide = (id) => client.put(`/api/rides/${id}/start`).then((r) => r.data);

export const completeRide = (id) => client.put(`/api/rides/${id}/complete`).then((r) => r.data);

export const cancelRide = (id, reason) =>
  client.put(`/api/rides/${id}/cancel`, null, { params: reason ? { reason } : {} }).then((r) => r.data);

export const getAvailableRides = () => client.get('/api/rides/available').then((r) => r.data);

export const getDriverRides = () => client.get('/api/rides/driver').then((r) => r.data);
