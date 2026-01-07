export const addBooking = async (bookingData) => {
  const response = await fetch("/api/bookings", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(bookingData),
  });

  if (!response.ok) {
    const errorData = await response.json();
    throw { message: errorData.error || "Booking failed" };
  }
  return response;
};
