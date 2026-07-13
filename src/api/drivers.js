import client from './client';

// RegisterDriverRequest: licenseNumber, vehicleMake, vehicleModel, vehicleColor,
// vehicleYear, licensePlate, vehicleType ('SEDAN'|'SUV'|'SPORTSCAR'|'HATCHBACK'|'AUTO'|'BIKE')
export const registerAsDriver = (payload) => client.post('/api/drivers/register', payload).then((r) => r.data);

export const getMyDriverProfile = () => client.get('/api/drivers/me').then((r) => r.data);

export const setAvailability = (available) =>
  client.put(`/api/drivers/availability?available=${available}`).then((r) => r.data);

export const updateLocation = (latitude, longitude) =>
  client.put(`/api/drivers/location?latitude=${latitude}&longitude=${longitude}`).then((r) => r.data);
