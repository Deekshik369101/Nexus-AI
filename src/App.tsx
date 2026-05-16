import { 
  BrowserRouter as Router, 
  Routes, 
  Route, 
  Navigate,
  useLocation
} from 'react-router-dom';
import { AuthProvider, WorkspaceProvider, useAuth } from './context';
import DashboardLayout from './layouts/DashboardLayout';

// Pages
import LoginPage from './pages/LoginPage';
import DashboardHome from './pages/DashboardHome';
import NotesPage from './pages/NotesPage';
import ChatPage from './pages/ChatPage';
import FilesPage from './pages/FilesPage';
import TasksPage from './pages/TasksPage';
import SettingsPage from './pages/SettingsPage';

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { user, isLoading } = useAuth();
  const location = useLocation();

  if (isLoading) {
    return (
      <div className="h-screen w-full bg-[#09090b] flex flex-col items-center justify-center gap-4">
        <div className="w-12 h-12 rounded-xl bg-indigo-600 animate-pulse" />
        <p className="text-zinc-500 animate-pulse font-medium tracking-widest text-xs uppercase">Initializing Workspace...</p>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return <>{children}</>;
}

export default function App() {
  return (
    <AuthProvider>
      <WorkspaceProvider>
        <Router>
          <Routes>
            {/* Public Routes */}
            <Route path="/login" element={<LoginPage />} />

            {/* Protected Dashboard Routes */}
            <Route
              path="/*"
              element={
                <ProtectedRoute>
                  <DashboardLayout>
                    <Routes>
                      <Route path="/" element={<DashboardHome />} />
                      <Route path="/notes" element={<NotesPage />} />
                      <Route path="/chats" element={<ChatPage />} />
                      <Route path="/files" element={<FilesPage />} />
                      <Route path="/tasks" element={<TasksPage />} />
                      <Route path="/settings" element={<SettingsPage />} />
                      {/* Fallback to home */}
                      <Route path="*" element={<Navigate to="/" replace />} />
                    </Routes>
                  </DashboardLayout>
                </ProtectedRoute>
              }
            />
          </Routes>
        </Router>
      </WorkspaceProvider>
    </AuthProvider>
  );
}
