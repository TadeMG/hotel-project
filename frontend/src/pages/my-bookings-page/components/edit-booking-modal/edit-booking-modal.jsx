import React, { useState, useEffect } from "react";
import { Modal, Loader } from "../../../../components";
import styles from "./edit-booking-modal.module.css";

export const EditBookingModal = ({ booking, isOpen, onClose, onSave }) => {
  const [formData, setFormData] = useState({
    checkInDate: "",
    checkOutDate: "",
    guestCount: 1,
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (booking) {
      setFormData({
        checkInDate: booking.checkInDate.split("T")[0],
        checkOutDate: booking.checkOutDate.split("T")[0],
        guestCount: booking.guestCount,
      });
    }
  }, [booking]);

  const handleSave = async () => {
    setLoading(true);
    await onSave(booking.id, formData);
    setLoading(false);
  };

  if (!isOpen || !booking) return null;

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Редактирование бронирования"
      footer={
        <>
          <button className="btn btn-secondary" onClick={onClose}>
            Отмена
          </button>
          <button
            className="btn btn-primary"
            onClick={handleSave}
            disabled={loading}
          >
            {loading ? <Loader size="small" inline /> : "Сохранить"}
          </button>
        </>
      }
    >
      <label className={styles.dateInput}>
        Дата заезда:
        <input
          type="date"
          value={formData.checkInDate}
          min={new Date().toISOString().split("T")[0]}
          onChange={(e) =>
            setFormData({ ...formData, checkInDate: e.target.value })
          }
        />
      </label>
      <label className={styles.dateInput}>
        Дата выезда:
        <input
          type="date"
          value={formData.checkOutDate}
          min={formData.checkInDate}
          onChange={(e) =>
            setFormData({ ...formData, checkOutDate: e.target.value })
          }
        />
      </label>
      <label className={styles.dateInput}>
        Количество гостей:
        <input
          type="number"
          min="1"
          value={formData.guestCount}
          onChange={(e) =>
            setFormData({ ...formData, guestCount: Number(e.target.value) })
          }
        />
      </label>
    </Modal>
  );
};
