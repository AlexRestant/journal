import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "../assets/styles/Header.css";

export default function Header() {
  const [dateTime, setDateTime] = useState(new Date());
  const navigate = useNavigate();

  useEffect(() => {
    const interval = setInterval(() => {
      setDateTime(new Date());
    }, 60000);
    return () => clearInterval(interval);
  }, []);

  const formatDateTime = (date) => {
    return date.toLocaleString("ru-RU", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <header className="app-header">
      <div className="logo" onClick={() => navigate("/")}>
        <span className="logo-icon">⚙️</span>
        <span className="logo-text">ОАО БЕЛАЗ</span>
      </div>

      <nav className="nav-links">
        <button onClick={() => navigate("/journal")}>Журнал заявок</button>
        <button onClick={() => navigate("/cabinet")}>Мой профиль</button>
      </nav>

      <div className="filters">
        <select>
          <option value="date">Сортировка по дате</option>
          <option value="priority">Сортировка по приоритету</option>
          <option value="status">Сортировка по статусу</option>
        </select>
      </div>

      <div className="datetime">{formatDateTime(dateTime)}</div>
    </header>
  );
}
