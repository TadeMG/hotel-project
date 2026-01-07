const initialState = {
  modal: {
    isOpen: false,
    modalType: null,
    modalProps: {},
  },
};

export const appReducer = (state = initialState, action) => {
  switch (action.type) {
    case "OPEN_MODAL":
      return {
        ...state,
        modal: {
          ...state.modal,
          ...action.payload,
          isOpen: true,
        },
      };
    case "CLOSE_MODAL":
      return initialState;
    default:
      return state;
  }
};
