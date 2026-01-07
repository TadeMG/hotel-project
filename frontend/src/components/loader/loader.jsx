import React from "react";
import styles from "./loader.module.css";

export const Loader = ({
  size = "medium",
  className = "",
  inline = false,
  fullPage = false,
}) => {
  const containerClass = `${styles.loaderContainer} ${
    inline ? styles.inline : ""
  } ${fullPage ? styles.fullPage : ""} ${className}`;
  const loaderClass = `${styles.loader} ${styles[size]}`;

  return (
    <div className={containerClass}>
      <div className={loaderClass}></div>
    </div>
  );
};
