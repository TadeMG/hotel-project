export const getRoom = async (id) => {
  const response = await fetch(`/api/rooms/${id}`);
  return response.json();
};
