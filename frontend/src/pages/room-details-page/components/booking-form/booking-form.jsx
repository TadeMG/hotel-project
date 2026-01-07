import { Loader } from "../../../../components/loader/loader";
import styles from "./booking-form.module.css";

export const BookingForm = ({
  dates,
  setDates,
  handleBooking,
  bookingLoading,
}) => {
  return (
    <div className={styles.bookingSection}>
      <label className={styles.dateInput}>
        Заезд:{" "}
        <input
          type="date"
          value={dates.checkInDate}
          min={new Date().toISOString().split("T")[0]}
          onChange={(e) => setDates({ ...dates, checkInDate: e.target.value })}
        />
      </label>
      <label className={styles.dateInput}>
        Выезд:{" "}
        <input
          type="date"
          value={dates.checkOutDate}
          min={dates.checkInDate || new Date().toISOString().split("T")[0]}
          onChange={(e) => setDates({ ...dates, checkOutDate: e.target.value })}
        />
      </label>
      <label className={styles.dateInput}>
        Количество гостей:{" "}
        <input
          type="number"
          min="1"
          value={dates.guestCount}
          onChange={(e) =>
            setDates({
              ...dates,
              guestCount: parseInt(e.target.value),
            })
          }
        />
      </label>
      <button
        onClick={handleBooking}
        className={styles.btnBook}
        disabled={bookingLoading}
      >
        {bookingLoading ? <Loader size="small" inline /> : "Забронировать"}
      </button>
    </div>
  );
};
