import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./Context/AuthProvider";
import ProtectedRoutes from "./Context/ProtectedRoutes";

import Layout from "./Components/Layout";
import AuthLayout from "./Components/AuthLayout";

import Login from "./Pages/Auth/Login";
import Register from "./Pages/Auth/Register";
import ResetPassword from "./Pages/Auth/ResetPassword";

import Home from "./Pages/Home";
import Decks from "./Pages/Decks/Decks";
import DeckDetails from "./Pages/Decks/DeckDetails";
import CreateDeck from "./Pages/Decks/CreateDeck";
import SharedDecks from "./Pages/Shared/SharedDecks";
import Quiz from "./Pages/Quiz/Quiz";
import Quizzes from "./Pages/Quiz/Quizzes";
import Profile from "./Pages/Profile";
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
          <Route path="/" element={<Home />} />
          <Route path="/decks" element={<Decks />} />
          <Route path="/decks/:id" element={<DeckDetails />} />
          <Route path="/decks/create" element={<CreateDeck />} />
          <Route path="/shared" element={<SharedDecks />} />
          <Route path="/quiz/:id" element={<Quiz />} />
          <Route path="/quizzes" element={<Quizzes />} />
          <Route path="/profile" element={<Profile />} />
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