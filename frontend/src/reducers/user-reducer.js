const initialState = {
  user: null,
  isAuthenticated: false,
  role: null,
};

export const userReducer = (state = initialState, action) => {
  switch (action.type) {
    case "LOGIN_SUCCESS":
      sessionStorage.setItem("userData", JSON.stringify(action.payload));
      return {
        ...state,
        user: action.payload,
        isAuthenticated: true,
        role: action.payload.role,
      };
    case "SET_USER":
      return {
        ...state,
        user: action.payload,
        isAuthenticated: true,
        role: action.payload.role,
      };
    case "LOGOUT":
      sessionStorage.removeItem("userData");
      return {
        ...state,
        user: null,
        isAuthenticated: false,
        role: null,
      };
    default:
      return state;
  }
};
