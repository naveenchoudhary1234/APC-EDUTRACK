import { Routes, Route } from "react-router-dom";
import Navbar from "./component/Navbar";
import PrivateRoute from "./component/PrivateRoute";
import { AuthProvider } from "./context/AuthContext";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Courses from "./pages/Courses";
import Profile from "./pages/Profile";
import Dashboard from "./pages/Dashboard";
import About from "./pages/About";
import Contact from "./pages/Contact";

function App() {
  return (
    <AuthProvider>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/courses" element={<Courses />} />
        <Route path="/profile" element={<PrivateRoute role="student"><Profile /></PrivateRoute>} />
        <Route path="/dashboard" element={<PrivateRoute role="instructor"><Dashboard /></PrivateRoute>} />
      </Routes>
    </AuthProvider>
  );
}

export default App;