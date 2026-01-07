import styles from "./booking-details.module.css";

export const BookingDetails = ({ booking, onCancel, onEdit }) => {
  return (
    <div className={styles.bookingInfo}>
      <h4>Ваше бронирование:</h4>
      <p>Заезд: {new Date(booking.checkInDate).toLocaleDateString()}</p>
      <p>Выезд: {new Date(booking.checkOutDate).toLocaleDateString()}</p>
      {booking.guestCount && <p>Гостей: {booking.guestCount}</p>}
      <div className={styles.buttons}>
        <button onClick={onEdit} className={styles.btnEdit}>
          Редактировать
        </button>
        <button
          onClick={onCancel}
          className={`${styles.btnCancel} ${styles.cancelButton}`}
        >
          Отменить бронирование
        </button>
      </div>
    </div>
  );
};
