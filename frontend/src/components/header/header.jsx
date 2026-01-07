import React from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import styles from "./header.module.css";

import logo from "../../assets/logo.svg";

export const Header = () => {
  const { user, isAuthenticated } = useSelector((state) => state.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await fetch("/api/auth/logout", { method: "POST" });
    } catch (err) {
      console.error("Logout error:", err);
    }
    dispatch({ type: "LOGOUT" });
    navigate("/");
  };

  return (
    <header className={styles.header}>
      <div className={styles.logo}>
        <NavLink to="/" className={styles.logoLink}>
          <img src={logo} alt="logo" className={styles.logoImage} />
          <span>Главная</span>
        </NavLink>
      </div>
      <nav className={styles.nav}>
        {isAuthenticated ? (
          <>
            <NavLink
              to="/my-bookings"
              className={({ isActive }) =>
                `${styles.navLink} ${isActive ? styles.active : ""}`
              }
            >
              Мои номера
            </NavLink>
            {user?.role === "admin" && (
              <NavLink
                to="/admin"
                className={({ isActive }) =>
                  `${styles.navLink} ${isActive ? styles.active : ""}`
                }
              >
                Админ
              </NavLink>
            )}
            <button onClick={handleLogout} className={styles.logoutBtn}>
              Выход
            </button>
          </>
        ) : (
          <>
            <NavLink
              to="/login"
              className={({ isActive }) =>
                `${styles.navLink} ${isActive ? styles.active : ""}`
              }
            >
              Вход
            </NavLink>
            <NavLink
              to="/register"
              className={({ isActive }) =>
                `${styles.navLink} ${isActive ? styles.active : ""}`
              }
            >
              Регистрация
            </NavLink>
          </>
        )}
      </nav>
    </header>
  );
};
