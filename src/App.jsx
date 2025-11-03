import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Layout } from './components/Layout/Layout';
import { Dashboard } from './pages/Dashboard/Dashboard';
import { Documents } from './pages/Documents/Documents';
import { AITools } from './pages/AITools/AITools';
import { Login } from './pages/Auth/Login';
import { Register } from './pages/Auth/Register';
import { useAuthStore } from './store/useAuthStore';
import './config/i18n.config';

const PrivateRoute = ({ children }) => {
  const { isAuthenticated } = useAuthStore();
  return isAuthenticated ? <Layout>{children}</Layout> : <Navigate to="/login" />;
};

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        
        <Route
          path="/dashboard"
          element={
            <PrivateRoute>
              <Dashboard />
            </PrivateRoute>
          }
        />
        
        <Route
          path="/documents"
          element={
            <PrivateRoute>
              <Documents />
            </PrivateRoute>
          }
        />
        
        <Route
          path="/ai-tools"
          element={
            <PrivateRoute>
              <AITools />
            </PrivateRoute>
          }
        />
        
        <Route
          path="/workflows"
          element={
            <PrivateRoute>
              <div>
                <h1 className="text-3xl font-bold">Workflows</h1>
                <p className="mt-4">Workflow management coming soon...</p>
              </div>
            </PrivateRoute>
          }
        />
        
        <Route
          path="/settings"
          element={
            <PrivateRoute>
              <div>
                <h1 className="text-3xl font-bold">Settings</h1>
                <p className="mt-4">Settings page coming soon...</p>
              </div>
            </PrivateRoute>
          }
        />
        
        <Route path="/" element={<Navigate to="/dashboard" />} />
        <Route path="*" element={<Navigate to="/dashboard" />} />
      </Routes>
    </Router>
  );
}

export default App;
