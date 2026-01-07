import { Loader } from "../../../../components/loader/loader";
import styles from "./create-room-form.module.css";

export const CreateRoomForm = ({
  newRoom,
  setNewRoom,
  onSubmit,
  isCreating,
}) => {
  return (
    <div className={styles.managementSection}>
      <h3>Добавить номер</h3>
      <form onSubmit={onSubmit} className={styles.formContainer}>
        <div className={styles.formGrid}>
          <input
            placeholder="URL изображения"
            value={newRoom.imageUrl}
            onChange={(e) =>
              setNewRoom({ ...newRoom, imageUrl: e.target.value })
            }
            required
            className={`input-control ${styles.input}`}
          />
          <textarea
            placeholder="Описание"
            value={newRoom.content}
            onChange={(e) =>
              setNewRoom({ ...newRoom, content: e.target.value })
            }
            required
            className={`input-control ${styles.textarea}`}
            rows="1"
          />
          <button
            type="submit"
            className="btn btn-primary"
            disabled={isCreating}
          >
            {isCreating ? <Loader size="small" inline /> : "Добавить"}
          </button>
        </div>
      </form>
    </div>
  );
};
