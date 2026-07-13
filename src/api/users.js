import client from './client';

export const getMyProfile = () => client.get('/api/users/me').then((r) => r.data);

// UpdateProfileRequest: firstName, lastName, phoneNumber
export const updateMyProfile = (payload) => client.put('/api/users/me', payload).then((r) => r.data);

export const deactivateAccount = () => client.delete('/api/users/me').then((r) => r.data);
