import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getRooms } from "../../api";
import { Loader } from "../../components";
import { RoomCard } from "./components/room-card/room-card";
import styles from "./rooms-page.module.css";

export const RoomsPage = () => {
  const dispatch = useDispatch();
  const { rooms, loading, error } = useSelector((state) => state.room);
  const { role } = useSelector((state) => state.user);

  const displayedRooms =
    role === "admin" ? rooms : rooms.filter((room) => !room.booked);

  useEffect(() => {
    const fetchRooms = async () => {
      dispatch({ type: "FETCH_ROOMS_REQUEST" });
      try {
        const data = await getRooms();
        dispatch({ type: "FETCH_ROOMS_SUCCESS", payload: data });
      } catch (err) {
        dispatch({ type: "FETCH_ROOMS_FAILURE", payload: err.message });
      }
    };
    fetchRooms();
  }, [dispatch]);

  if (loading) return <Loader fullPage />;
  if (error) return <p>Ошибка: {error}</p>;

  return (
    <div className={styles.container}>
      <h2 className={styles.title}>Доступные номера</h2>
      <div className={styles.cardGrid}>
        {displayedRooms.map((room) => (
          <RoomCard key={room.id} room={room} />
        ))}
      </div>
    </div>
  );
};
