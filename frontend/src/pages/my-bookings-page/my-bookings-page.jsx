import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Modal, Loader } from "../../components";
import { BookingCard } from "./components/booking-card/booking-card";
import { getUserBookings, deleteBooking } from "../../api";
import { useModal } from "../../hooks";
import styles from "./my-bookings-page.module.css";

export const MyBookingsPage = () => {
  const [bookings, setBookings] = useState([]);
  const { isOpen, modalType, modalProps, openModal, closeModal } = useModal();
  const [loading, setLoading] = useState(true);
  const [isCanceling, setIsCanceling] = useState(false);

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const data = await getUserBookings();
        setBookings(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchBookings();
  }, []);

  const openCancelModal = (id) => {
    openModal("CANCEL_BOOKING", { bookingId: id });
  };

  const handleCancel = async () => {
    const { bookingId } = modalProps;
    if (!bookingId) return;
    setIsCanceling(true);
    try {
      const response = await deleteBooking(bookingId);
      if (response.ok) {
        setBookings(bookings.filter((b) => b.id !== bookingId));
        closeModal();
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsCanceling(false);
    }
  };

  return (
    <div className={styles.container}>
      <h2 className={styles.title}>Мои номера</h2>
      {loading ? (
        <Loader fullPage />
      ) : (
        <div className={styles.cardGrid}>
          {bookings.length === 0 ? (
            <p className={styles.noBookings}>Нет забронированных номеров.</p>
          ) : (
            bookings.map((booking) => (
              <BookingCard
                key={booking.id}
                booking={booking}
                onCancel={openCancelModal}
              />
            ))
          )}
        </div>
      )}

      <Modal
        isOpen={isOpen && modalType === "CANCEL_BOOKING"}
        onClose={closeModal}
        title="Подтверждение отмены"
        footer={
          <div className={styles.modalFooter}>
            <button
              onClick={closeModal}
              className={`btn btn-secondary ${styles.modalBtn}`}
            >
              Нет
            </button>
            <button
              onClick={handleCancel}
              className={`btn btn-danger ${styles.modalBtn}`}
            >
              {isCanceling ? <Loader size="small" inline /> : "Да, отменить"}
            </button>
          </div>
        }
      >
        <p>Вы уверены, что хотите отменить это бронирование?</p>
      </Modal>
    </div>
  );
};
