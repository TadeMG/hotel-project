export const deleteRoom = async (id) => {
  const response = await fetch(`/api/rooms/${id}`, {
    method: "DELETE",
  });
  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.error || "Failed to delete room");
  }
  return response;
};
