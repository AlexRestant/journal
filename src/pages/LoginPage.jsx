import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useUserStore } from "../store/userStore";
import "../assets/styles/LoginPage.css";

export default function LoginPage() {
  const [id, setIdInput] = useState("");
  const [password, setPasswordInput] = useState("");
  const [error, setError] = useState("");
  const setId = useUserStore((state) => state.setId);
  const setRole = useUserStore((state) => state.setRole);
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    const expectedPassword = id.slice(-4);

    if (password === expectedPassword) {
      setId(id);
      setRole(null);
      navigate("/cabinet");
    } else {
      setError("Неверный табельный номер или пароль");
    }
  };

  return (
    <div className="login-container">
      <div className="login-box">
        <h2>Вход в систему</h2>
        <form onSubmit={handleLogin}>
          <label htmlFor="id">Табельный номер:</label>
          <input
            type="text"
            id="id"
            value={id}
            onChange={(e) => setIdInput(e.target.value)}
            required
          />

          <label htmlFor="password">Пароль (последние 4 цифры):</label>
          <input
            type="password"
            id="password"
            value={password}
            onChange={(e) => setPasswordInput(e.target.value)}
            required
          />

          <button type="submit">Войти</button>
          {error && <p className="error">{error}</p>}
        </form>
      </div>
    </div>
  );
}
