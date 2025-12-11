import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import UploadDocument from "./pages/UploadDocument";
import AdminDocuments from "./pages/AdminDocuments";
import PrivateRoute from "./routes/PrivateRoute";
import { AuthProvider } from "./context/AuthContext";
import { Navigate } from "react-router-dom";

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Navigate to="/login" />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          <Route
            path="/user"
            element={
              <PrivateRoute roleRequired="user">
                <UploadDocument />
              </PrivateRoute>
            }
          />

          <Route
            path="/admin"
            element={
              <PrivateRoute roleRequired="admin">
                <AdminDocuments />
              </PrivateRoute>
            }
          />

          <Route path="/unauthorized" element={<h1>Unauthorized</h1>} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
