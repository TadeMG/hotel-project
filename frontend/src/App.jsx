import React, { useEffect, useLayoutEffect } from "react";
import { Routes, Route } from "react-router-dom";
import { useDispatch } from "react-redux";
import { Header } from "./components/header/header";
import { Loader } from "./components/loader/loader";
import {
  LoginPage,
  RegisterPage,
  RoomsPage,
  RoomDetailsPage,
  MyBookingsPage,
  AdminDashboardPage,
  ErrorPage,
} from "./pages";
import styles from "./App.module.css";

export const App = () => {
  const dispatch = useDispatch();
  const [isAuthChecked, setIsAuthChecked] = React.useState(false);

  useLayoutEffect(() => {
    const currentUserDataJSON = sessionStorage.getItem("userData");

    if (!currentUserDataJSON) {
      return;
    }

    const currentUserData = JSON.parse(currentUserDataJSON);

    dispatch({
      type: "SET_USER",
      payload: {
        ...currentUserData,
        roleId: Number(currentUserData.roleId),
      },
    });
  }, [dispatch]);

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const response = await fetch("/api/auth/user");
        if (response.ok) {
          const user = await response.json();
          if (user && !user.error) {
            dispatch({ type: "LOGIN_SUCCESS", payload: user });
          }
        }
      } catch (error) {
        console.error("Auth check failed", error);
      } finally {
        setIsAuthChecked(true);
      }
    };
    checkAuth();
  }, [dispatch]);

  if (!isAuthChecked) {
    return <Loader fullPage />;
  }

  return (
    <div className="app">
      <Header />
      <main className={styles.mainContent}>
        <Routes>
          <Route path="/" element={<RoomsPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/rooms" element={<RoomsPage />} />
          <Route path="/rooms/:id" element={<RoomDetailsPage />} />
          <Route path="/my-bookings" element={<MyBookingsPage />} />
          <Route path="/admin" element={<AdminDashboardPage />} />
          <Route path="/error" element={<ErrorPage />} />
        </Routes>
      </main>
    </div>
  );
};
