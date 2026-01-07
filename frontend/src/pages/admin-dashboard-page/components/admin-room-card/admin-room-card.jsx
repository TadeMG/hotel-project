import React from "react";
import styles from "./admin-room-card.module.css";

export const AdminRoomCard = ({
  room,
  isBooked,
  onEdit,
  onDelete,
  onClick,
}) => {
  return (
    <div
      className={`${styles.adminRoomBox} ${!isBooked ? styles.free : ""}`}
      onClick={onClick}
    >
      {room.imageUrl ? (
        <img src={room.imageUrl} alt="Room" className={styles.adminRoomImage} />
      ) : (
        <div className={styles.photoPlaceholder}>Фото</div>
      )}
      <div className={styles.roomActions}>
        <button className={styles.editBtn} onClick={(e) => onEdit(e, room)}>
          Редактировать
        </button>
        <button
          className={styles.deleteBtn}
          onClick={(e) => onDelete(e, room.id)}
        >
          Удалить
        </button>
      </div>
    </div>
  );
};
