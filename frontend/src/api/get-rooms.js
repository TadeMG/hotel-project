export const getRooms = async () => {
  const response = await fetch("/api/rooms");
  return response.json();
};
