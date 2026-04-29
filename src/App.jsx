import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { ToastProvider } from './context/ToastContext';
import Header from './components/Header';
import UsersPage from './pages/UsersPage';
import UserDetailPage from './pages/UserDetailPage';
import './styles/global.css';

function Layout({ children }) {
  return (
    <div className="app-layout">
      <div className="main-content">
        <Header />
        {children}
      </div>
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <ToastProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Layout><UsersPage /></Layout>} />
            <Route path="/users/:id" element={<Layout><UserDetailPage /></Layout>} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </BrowserRouter>
      </ToastProvider>
    </ThemeProvider>
  );
}
