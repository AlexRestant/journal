import { useUserStore } from "../store/userStore";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";
import Header from "../components/Header.jsx";
import "../assets/styles/CabinetPage.css";

export default function CabinetPage() {
  const { id, role, setRole } = useUserStore();
  const navigate = useNavigate();

  useEffect(() => {
    if (!id) {
      navigate("/login");
    }
  }, [id, navigate]);

  const handleRoleChange = (e) => {
    const selectedRole = e.target.value;
    setRole(selectedRole);

    switch (selectedRole) {
      case "dispatcher":
        navigate("/dispatcher");
        break;
      case "worker":
        navigate("/requests");
        break;
      case "admin":
        navigate("/journal");
        break;
      default:
        navigate("/cabinet");
    }
  };

  // Заглушка для будущих данных из API
  const userData = {
    fullName: "Иванов Александр Сергеевич",
    department: "Отдел программного обеспечения",
    position: "Программист",
    avatarUrl: "/assets/images/avatar-placeholder.png", // можно заменить позже
  };

  return (
    <>
      <Header />
      <div className="cabinet-container">
        <div className="profile-card">
          <div className="profile-header">
            <img
              src={userData.avatarUrl}
              alt="Аватар"
              className="profile-avatar"
            />
            <div>
              <h2>{userData.fullName}</h2>
              <p>{userData.position}</p>
              <p>{userData.department}</p>
            </div>
          </div>

          <div className="profile-details">
            <p>
              <strong>Табельный номер:</strong> {id}
            </p>
            <p>
              <strong>Текущая роль:</strong> {role || "— не выбрана —"}
            </p>

            <div className="role-select">
              <label htmlFor="role">Выберите роль:</label>
              <select id="role" value={role || ""} onChange={handleRoleChange}>
                <option value="">-- Выберите --</option>
                <option value="worker">Исполнитель</option>
                <option value="dispatcher">Диспетчер</option>
                <option value="admin">Программист</option>
              </select>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
