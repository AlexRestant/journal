import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import LoginPage from "./pages/LoginPage";
import DispatcherPage from "./pages/DispatcherPage";
import JournalPage from "./pages/JournalPage";
import CabinetPage from "./pages/CabinetPage";

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LoginPage />} />
        <Route path="/dispatcher" element={<DispatcherPage />} />
        <Route path="/journal" element={<JournalPage />} />
        <Route path="/cabinet" element={<CabinetPage />} />
      </Routes>
    </Router>
  );
}
