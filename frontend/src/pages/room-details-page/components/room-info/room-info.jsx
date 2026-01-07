import styles from "./room-info.module.css";

export const RoomInfo = ({ room, children }) => {
  return (
    <>
      <div className={styles.imageContainer}>
        {room.imageUrl ? (
          <img src={room.imageUrl} alt="Room" className={styles.roomImage} />
        ) : (
          <div className={styles.photoPlaceholder}>Фото</div>
        )}
      </div>
      <div className={styles.info}>
        <h3>Информация о номере</h3>
        <p>Описание: {room.content}</p>
        {children}
      </div>
    </>
  );
};
