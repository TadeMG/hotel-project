import { useDispatch, useSelector } from "react-redux";

export const useModal = () => {
  const dispatch = useDispatch();
  const { isOpen, modalType, modalProps } = useSelector(
    (state) => state.app.modal
  );

  const openModal = (type, props = {}) => {
    dispatch({
      type: "OPEN_MODAL",
      payload: { modalType: type, modalProps: props },
    });
  };

  const closeModal = () => {
    dispatch({ type: "CLOSE_MODAL" });
  };

  return { isOpen, modalType, modalProps, openModal, closeModal };
};
