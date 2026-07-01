import { Routes, Route, Navigate } from 'react-router-dom';
import UserDashboardMain from './pages/UserDashboard/UserDashboardMain.jsx';
import EngineerDashboardMain from './pages/EngineerDashboard/EngineerDashboardMain.jsx';

function App() {
  return (
    <div className="app-container">
      <Routes>
        <Route path="/" element={<UserDashboardMain />} />
        <Route path="/user-dashboard" element={<UserDashboardMain />} />
        
        <Route path="/engineer-dashboard" element={<EngineerDashboardMain />} />
        
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  );
}

export default App;