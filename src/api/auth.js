import client from './client';

// RegisterRequest: firstName, lastName, email, password, phoneNumber, role ('RIDER' | 'DRIVER')
export const register = (payload) => client.post('/api/auth/register', payload).then((r) => r.data);

// LoginRequest: email, password  -> AuthResponse { accessToken, refreshToken, tokenType, userId, email, firstName, role }
export const login = (payload) => client.post('/api/auth/login', payload).then((r) => r.data);
