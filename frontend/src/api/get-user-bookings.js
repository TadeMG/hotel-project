export const getUserBookings = async () => {
  const response = await fetch("/api/bookings");
  return response.json();
};
