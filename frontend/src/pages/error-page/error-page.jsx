import React from "react";
import { Link } from "react-router-dom";

import styles from "./error-page.module.css";

export const ErrorPage = () => {
  return (
    <div className={styles.container}>
      <h1>Ошибка</h1>
      <p>Этот номер уже забронирован или недоступен.</p>
      <Link to="/">
        <button className={styles.homeButton}>На главную</button>
      </Link>
    </div>
  );
};
