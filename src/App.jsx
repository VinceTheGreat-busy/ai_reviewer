import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./Context/AuthProvider";
import ProtectedRoutes from "./Context/ProtectedRoutes";

import Layout from "./Components/Layout";
import AuthLayout from "./Components/AuthLayout";

import Login from "./Pages/Auth/Login";
import Register from "./Pages/Auth/Register";
import ResetPassword from "./Pages/Auth/ResetPassword";
import Upload from "./Pages/Upload";

function Pages() {
  return (
    <Routes>
      <Route element={<AuthLayout />} >
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/reset-password" element={<ResetPassword />} />
      </Route>
      <Route element={<ProtectedRoutes />} >
        <Route element={<Layout />} >
          <Route path="/" element={<h1>Hello World</h1>} />
          <Route path="/upload" element={<Upload />} />
        </Route>
      </Route>
    </Routes>
  )
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Pages />
      </BrowserRouter>
    </AuthProvider>
  )
}