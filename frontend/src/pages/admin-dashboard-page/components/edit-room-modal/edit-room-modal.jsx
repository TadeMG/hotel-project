import React from "react";
import { Modal } from "../../../../components/modal/modal";
import { Loader } from "../../../../components/loader/loader";
import styles from "./edit-room-modal.module.css";

export const EditRoomModal = ({
  isOpen,
  onClose,
  onSubmit,
  data,
  setData,
  isSaving,
}) => {
  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Редактирование номера"
      footer={null}
    >
      <form onSubmit={onSubmit} className={styles.formContainer}>
        <div className={styles.formGrid}>
          <input
            placeholder="URL изображения"
            value={data.imageUrl}
            onChange={(e) => setData({ ...data, imageUrl: e.target.value })}
            required
            className={styles.input}
          />
          <textarea
            placeholder="Описание"
            value={data.content}
            onChange={(e) => setData({ ...data, content: e.target.value })}
            required
            className={`${styles.textarea} ${styles.fullWidth}`}
            rows="3"
          />
        </div>
        <button type="submit" className={styles.btnPrimary} disabled={isSaving}>
          {isSaving ? <Loader size="small" inline /> : "Обновить номер"}
        </button>
        <button type="button" onClick={onClose} className={styles.btnSecondary}>
          Отменить
        </button>
      </form>
    </Modal>
  );
};
