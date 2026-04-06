import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ThemeProvider } from "../context/ThemeContext";
import { AuthProvider }  from "../context/AuthContext";
import Navbar      from "../components/Navbar";
import Footer      from "../components/Footer";
import HomePage    from "../pages/HomePage";
import UploadPage  from "../pages/UploadPage";
import ChatbotPage from "../pages/ChatbotPage";
import GuidancePage from "../pages/GuidancePage";
import LawyersPage from "../pages/LawyersPage";
import HistoryPage from "../pages/HistoryPage";
import LoginPage   from "../pages/LoginPage";
import RegisterPage from "../pages/RegisterPage";

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <BrowserRouter>
          <div className="min-h-screen flex flex-col bg-white dark:bg-gray-950 text-gray-900 dark:text-white">
            <Navbar />
            <main className="flex-1">
              <Routes>
                <Route path="/"         element={<HomePage />} />
                <Route path="/upload"   element={<UploadPage />} />
                <Route path="/chatbot"  element={<ChatbotPage />} />
                <Route path="/guidance" element={<GuidancePage />} />
                <Route path="/lawyers"  element={<LawyersPage />} />
                <Route path="/history"  element={<HistoryPage />} />
                <Route path="/login"    element={<LoginPage />} />
                <Route path="/register" element={<RegisterPage />} />
              </Routes>
            </main>
            <Footer />
          </div>
        </BrowserRouter>
      </AuthProvider>
    </ThemeProvider>
  );
}