import React, { useEffect, useState } from "react";
import { useParams, useNavigate, useLocation } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { Modal, Loader } from "../../components";
import {
  RoomInfo,
  BookingForm,
  BookingDetails,
  AdminControls,
  EditRoomModal,
} from "./components";
import { EditBookingModal } from "../my-bookings-page/components/edit-booking-modal/edit-booking-modal";
import {
  getRoom,
  addBooking,
  deleteRoom,
  updateRoom,
  getAllBookings,
  deleteBooking,
  updateBooking,
} from "../../api";
import styles from "./room-details-page.module.css";

export const RoomDetailsPage = () => {
  const { id } = useParams();
  const location = useLocation();
  const isMyBooking = location.state?.isMyBooking;
  const { isAuthenticated, role } = useSelector((state) => state.user);
  const { isOpen, modalType, modalProps } = useSelector(
    (state) => state.app.modal
  );
  const dispatch = useDispatch();
  const isAdmin = location.state?.isAdmin || role === "admin";
  const [room, setRoom] = useState(null);
  const [dates, setDates] = useState({
    checkInDate: new Date().toISOString().split("T")[0],
    checkOutDate: new Date(Date.now() + 86400000).toISOString().split("T")[0],
    guestCount: 1,
  });
  const [bookingLoading, setBookingLoading] = useState(false);
  const navigate = useNavigate();

  const [editFormData, setEditFormData] = useState({
    content: "",
    imageUrl: "",
  });
  const [isCancelingBooking, setIsCancelingBooking] = useState(false);

  useEffect(() => {
    const fetchRoom = async () => {
      try {
        const data = await getRoom(id);
        setRoom(data);

        if (data.booked && !isMyBooking && !isAdmin) {
          navigate("/error");
        }
      } catch (err) {
        console.error(err);
      }
    };
    fetchRoom();
  }, [id, isMyBooking, isAdmin, navigate]);

  const closeModal = () => {
    dispatch({ type: "CLOSE_MODAL" });
    if (modalProps.redirectUrl) {
      navigate(modalProps.redirectUrl);
    }
  };

  const handleBooking = async () => {
    if (!isAuthenticated) {
      navigate("/login");
      return;
    }
    setBookingLoading(true);
    setBookingLoading(true);
    try {
      await addBooking({ room: id, ...dates });
      dispatch({
        type: "OPEN_MODAL",
        payload: {
          modalType: "INFO",
          modalProps: {
            title: "Успешно",
            message: "Бронирование успешно!",
            redirectUrl: "/my-bookings",
          },
        },
      });
    } catch (err) {
      console.error(err);
      dispatch({
        type: "OPEN_MODAL",
        payload: {
          modalType: "INFO",
          modalProps: {
            title: "Ошибка",
            message: err.message || "Ошибка бронирования",
          },
        },
      });
    } finally {
      setBookingLoading(false);
    }
  };

  const handleDeleteRoom = () => {
    dispatch({ type: "OPEN_MODAL", payload: { modalType: "DELETE_ROOM" } });
  };

  const confirmDeleteRoom = async () => {
    try {
      const response = await deleteRoom(id);
      if (response.ok) {
        dispatch({ type: "CLOSE_MODAL" });
        navigate("/admin");
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleEditRoom = () => {
    setEditFormData({
      content: room.content,
      imageUrl: room.imageUrl,
    });
    dispatch({ type: "OPEN_MODAL", payload: { modalType: "EDIT_ROOM" } });
  };

  const handleUpdateRoom = async (e) => {
    e.preventDefault();
    try {
      const updatedRoom = await updateRoom(id, editFormData);
      setRoom(updatedRoom);
      dispatch({ type: "CLOSE_MODAL" });
    } catch (err) {
      console.error(err);
    }
  };

  const handleCancelEdit = () => {
    dispatch({ type: "CLOSE_MODAL" });
  };

  const handleCancelBooking = () => {
    dispatch({
      type: "OPEN_MODAL",
      payload: { modalType: "ADMIN_CANCEL_BOOKING" },
    });
  };

  const confirmAdminCancelBooking = async () => {
    try {
      const bookings = await getAllBookings();
      const booking = bookings.find((b) => b.room?.id === id);

      if (booking) {
        const deleteResponse = await deleteBooking(booking.id);
        if (deleteResponse.ok) {
          dispatch({ type: "CLOSE_MODAL" });
          navigate("/admin");
        }
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleUserCancelBooking = async () => {
    if (!location.state?.booking?.id) return;
    setIsCancelingBooking(true);
    try {
      const response = await deleteBooking(location.state.booking.id);
      if (response.ok) {
        dispatch({ type: "CLOSE_MODAL" });
        navigate("/my-bookings");
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsCancelingBooking(false);
    }
  };

  const handleEditBooking = () => {
    dispatch({
      type: "OPEN_MODAL",
      payload: { modalType: "EDIT_BOOKING" },
    });
  };

  const handleUpdateBooking = async (bookingId, bookingData) => {
    try {
      await updateBooking(bookingId, bookingData);
      dispatch({ type: "CLOSE_MODAL" });
      navigate("/my-bookings");
    } catch (err) {
      console.error(err);
    }
  };

  if (!room) return <Loader fullPage />;

  return (
    <div className={styles.container}>
      <RoomInfo room={room}>
        {isMyBooking && location.state?.booking && (
          <BookingDetails
            booking={location.state.booking}
            onCancel={() =>
              dispatch({
                type: "OPEN_MODAL",
                payload: { modalType: "CANCEL_BOOKING" },
              })
            }
            onEdit={handleEditBooking}
          />
        )}

        {isAdmin && (
          <AdminControls
            onEdit={handleEditRoom}
            onDelete={handleDeleteRoom}
            onCancelBooking={handleCancelBooking}
            isBooked={room.booked}
          />
        )}

        {!room.booked && !isAdmin && (
          <BookingForm
            dates={dates}
            setDates={setDates}
            handleBooking={handleBooking}
            bookingLoading={bookingLoading}
          />
        )}
      </RoomInfo>

      {isOpen && modalType === "EDIT_BOOKING" && location.state?.booking && (
        <EditBookingModal
          isOpen={isOpen}
          onClose={closeModal}
          booking={location.state.booking}
          onSave={handleUpdateBooking}
        />
      )}

      <EditRoomModal
        isOpen={isOpen && modalType === "EDIT_ROOM"}
        onClose={handleCancelEdit}
        onSubmit={handleUpdateRoom}
        data={editFormData}
        setData={setEditFormData}
      />
      <Modal
        isOpen={isOpen && modalType === "DELETE_ROOM"}
        onClose={closeModal}
        title="Удаление номера"
        footer={
          <div className={styles.modalFooter}>
            <button className="btn btn-secondary" onClick={closeModal}>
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
      <Modal
        isOpen={isOpen && modalType === "INFO"}
        onClose={closeModal}
        title={modalProps.title}
        footer={
          <button onClick={closeModal} className="btn btn-accent">
            OK
          </button>
        }
      >
        <p>{modalProps.message}</p>
      </Modal>
      <Modal
        isOpen={isOpen && modalType === "CANCEL_BOOKING"}
        onClose={closeModal}
        title="Подтверждение отмены"
        footer={
          <div className={styles.modalFooter}>
            <button onClick={closeModal} className="btn btn-secondary">
              Нет
            </button>
            <button
              onClick={handleUserCancelBooking}
              className="btn btn-danger"
              disabled={isCancelingBooking}
            >
              {isCancelingBooking ? (
                <Loader size="small" inline />
              ) : (
                "Да, отменить"
              )}
            </button>
          </div>
        }
      >
        <p>Вы уверены, что хотите отменить это бронирование?</p>
      </Modal>
      <Modal
        isOpen={isOpen && modalType === "ADMIN_CANCEL_BOOKING"}
        onClose={closeModal}
        title="Отмена бронирования"
        footer={
          <div className={styles.modalFooter}>
            <button className="btn btn-secondary" onClick={closeModal}>
              Отмена
            </button>
            <button
              className="btn btn-danger"
              onClick={confirmAdminCancelBooking}
            >
              Подтвердить
            </button>
          </div>
        }
      >
        <p>Вы уверены, что хотите отменить это бронирование?</p>
      </Modal>
    </div>
  );
};
