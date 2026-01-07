import React from "react";
import { Link } from "react-router-dom";
import styles from "./room-card.module.css";

export const RoomCard = ({ room }) => {
  return (
    <div className={styles.roomCard}>
      {room.imageUrl ? (
        <img
          src={room.imageUrl}
          alt={`Room ${room.number || room.id}`}
          className={styles.roomImage}
        />
      ) : (
        <div className={styles.photoPlaceholder}>Нет фото</div>
      )}
      <Link to={`/rooms/${room.id}`} className={styles.cardLink}>
        <button className={styles.actionBtn}>Подробнее</button>
      </Link>
    </div>
  );
};
