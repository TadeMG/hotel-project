import React, { useState } from "react";
import * as yup from "yup";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useDispatch } from "react-redux";
import { useNavigate, Link } from "react-router-dom";
import { Loader } from "../../components/loader/loader";
import styles from "./register-page.module.css";

const regFormSchema = yup.object().shape({
  login: yup
    .string()
    .required("Заполните логин")
    .matches(
      /^[\w._]+$/,
      "Неверно заполнен логин. Допускаются только буквы, цифры и знаки . _"
    )
    .min(4, "Неверно заполнен логин. Минимум 4 символа"),
  password: yup
    .string()
    .required("Заполните пароль")
    .matches(
      /^[\w._]+$/,
      "Неверно заполнен пароль. Допускаются буквы, цифры и знаки . _"
    )
    .min(6, "Неверно заполнен пароль. Минимум 6 символов")
    .max(18, "Неверно заполнен пароль. Максимум 18 символов"),
});

export const RegisterPage = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      login: "",
      password: "",
    },
    resolver: yupResolver(regFormSchema),
  });

  const [serverError, setServerError] = useState(null);
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const onSubmit = async ({ login, password }) => {
    setServerError(null);
    setLoading(true);
    try {
      const response = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username: login, password }),
      });
      const data = await response.json();
      if (data.error) {
        throw new Error(data.error);
      }
      if (!response.ok) {
        throw new Error(data.error || "Registration failed");
      }
      dispatch({ type: "LOGIN_SUCCESS", payload: data.user });
      navigate("/");
    } catch (err) {
      setServerError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const errorMessage =
    serverError || errors.login?.message || errors.password?.message;

  return (
    <div className={styles.container}>
      <h2>Регистрация</h2>
      {errorMessage && <p className={styles.error}>{errorMessage}</p>}
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className={styles.formGroup}>
          <input
            type="text"
            placeholder="Логин"
            className="input-control"
            {...register("login")}
          />
        </div>
        <div className={styles.formGroup}>
          <input
            type="password"
            placeholder="Пароль"
            className="input-control"
            {...register("password")}
          />
        </div>
        <button type="submit" className="btn btn-primary" disabled={loading}>
          {loading ? <Loader size="small" inline /> : "Регистрация"}
        </button>
      </form>
      <Link to="/login" className={styles.link}>
        Уже есть аккаунт? Войти
      </Link>
    </div>
  );
};
