import styles from "./admin-controls.module.css";

export const AdminControls = ({
  onEdit,
  onDelete,
  onCancelBooking,
  isBooked,
}) => {
  return (
    <div className={styles.adminControls}>
      <h4>Управление номером</h4>
      <div className={styles.adminButtons}>
        <button onClick={onEdit} className={styles.btnEdit}>
          Редактировать
        </button>
        <button onClick={onDelete} className={styles.btnDelete}>
          Удалить номер
        </button>
        {isBooked && (
          <button onClick={onCancelBooking} className={styles.btnCancel}>
            Отменить бронирование
          </button>
        )}
      </div>
    </div>
  );
};
