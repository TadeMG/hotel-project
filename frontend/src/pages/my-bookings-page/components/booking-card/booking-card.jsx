import React from "react";
import { Link } from "react-router-dom";
import styles from "./booking-card.module.css";

export const BookingCard = ({ booking, onCancel }) => {
  return (
    <div className={styles.roomCard}>
      <div className={styles.roomCardHeader}>
        <button
          onClick={() => onCancel(booking.id)}
          className={styles.closeBtn}
        >
          ✖
        </button>
      </div>
      {booking.room.imageUrl ? (
        <img
          src={booking.room.imageUrl}
          alt="Room"
          className={styles.roomImage}
        />
      ) : (
        <div className={styles.photoPlaceholder}>Фото</div>
      )}
      <Link
        to={`/rooms/${booking.room.id}`}
        state={{ isMyBooking: true, booking }}
      >
        <button className={styles.btnPrimary}>Открыть</button>
      </Link>
    </div>
  );
};
