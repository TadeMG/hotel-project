import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { Modal, Loader } from "../../components";
import { AdminRoomCard } from "./components/admin-room-card/admin-room-card";
import { CreateRoomForm } from "./components/create-room-form/create-room-form";
import { EditRoomModal } from "./components/edit-room-modal/edit-room-modal";
import {
  getRooms,
  getAllBookings,
  addRoom,
  deleteRoom,
  updateRoom,
} from "../../api";
import styles from "./admin-dashboard-page.module.css";

export const AdminDashboardPage = () => {
  const { role } = useSelector((state) => state.user);
  const navigate = useNavigate();

  useEffect(() => {
    if (role !== "admin") {
      navigate("/");
    }
  }, [role, navigate]);

  const [rooms, setRooms] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [newRoom, setNewRoom] = useState({
    content: "",
    imageUrl: "",
  });
  const [loading, setLoading] = useState(true);
  const [creating, setCreating] = useState(false);
  const [editingRoom, setEditingRoom] = useState(null);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [roomToDelete, setRoomToDelete] = useState(null);
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [editFormData, setEditFormData] = useState({
    content: "",
    imageUrl: "",
  });

  useEffect(() => {
    const loadData = async () => {
      await Promise.all([fetchRooms(), fetchBookings()]);
      setLoading(false);
    };
    loadData();
  }, []);

  const fetchRooms = async () => {
    const data = await getRooms();
    setRooms(data);
  };

  const fetchBookings = async () => {
    const data = await getAllBookings();
    setBookings(data);
  };

  const handleCreateRoom = async (e) => {
    e.preventDefault();
    setCreating(true);
    setCreating(true);
    await addRoom(newRoom);
    setNewRoom({
      content: "",
      imageUrl: "",
    });
    fetchRooms();
    setCreating(false);
  };

  const isBooked = (roomId) => {
    return bookings.some((b) => b.room?.id === roomId);
  };

  const handleRoomClick = (room) => {
    navigate(`/rooms/${room.id}`, { state: { isAdmin: true } });
  };

  const handleDeleteRoom = (e, roomId) => {
    e.stopPropagation();
    setRoomToDelete(roomId);
    setDeleteModalOpen(true);
  };

  const confirmDeleteRoom = async () => {
    if (!roomToDelete) return;

    try {
      const response = await deleteRoom(roomToDelete);
      if (response.ok) {
        fetchRooms();
        fetchBookings();
      }
    } catch (err) {
      console.error(err);
    } finally {
      setDeleteModalOpen(false);
      setRoomToDelete(null);
    }
  };

  const handleEditRoom = (e, room) => {
    e.stopPropagation();
    setEditingRoom(room);
    setEditFormData({
      content: room.content,
      imageUrl: room.imageUrl,
    });
    setEditModalOpen(true);
  };

  const handleUpdateRoom = async (e) => {
    e.preventDefault();
    setCreating(true);
    try {
      await updateRoom(editingRoom.id, editFormData);
      setEditFormData({ content: "", imageUrl: "" });
      setEditingRoom(null);
      setEditModalOpen(false);
      fetchRooms();
    } catch (err) {
      console.error(err);
    } finally {
      setCreating(false);
    }
  };

  const handleCancelEdit = () => {
    setEditFormData({ content: "", imageUrl: "" });
    setEditModalOpen(false);
  };

  return (
    <div className={styles.container}>
      <h2 className={styles.title}>Панель администратора</h2>

      {loading ? (
        <Loader fullPage />
      ) : (
        <>
          <div className={styles.statusSection}>
            <h3>Статус номеров</h3>
            <div className={styles.adminGrid}>
              {rooms.map((room) => (
                <AdminRoomCard
                  key={room.id}
                  room={room}
                  isBooked={isBooked(room.id)}
                  onEdit={handleEditRoom}
                  onDelete={handleDeleteRoom}
                  onClick={() => handleRoomClick(room)}
                />
              ))}
            </div>
          </div>

          <CreateRoomForm
            newRoom={newRoom}
            setNewRoom={setNewRoom}
            onSubmit={handleCreateRoom}
            isCreating={creating}
          />

          <EditRoomModal
            isOpen={editModalOpen}
            onClose={handleCancelEdit}
            onSubmit={handleUpdateRoom}
            data={editFormData}
            setData={setEditFormData}
            isSaving={creating}
          />

          <Modal
            isOpen={deleteModalOpen}
            onClose={() => setDeleteModalOpen(false)}
            title="Удаление номера"
            footer={
              <div className={styles.modalFooter}>
                <button
                  className="btn btn-secondary"
                  onClick={() => setDeleteModalOpen(false)}
                >
                  Отмена
                </button>
                <button className="btn btn-danger" onClick={confirmDeleteRoom}>
                  Удалить
                </button>
              </div>
            }
          >
            <p>Вы уверены, что хотите удалить этот номер?</p>
          </Modal>
        </>
      )}
    </div>
  );
};
