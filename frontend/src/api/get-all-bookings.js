export const getAllBookings = async () => {
  const response = await fetch("/api/bookings/all");
  return response.json();
};
