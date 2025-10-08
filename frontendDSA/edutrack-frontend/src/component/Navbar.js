import { Link, NavLink, useNavigate } from "react-router-dom"
import { useContext } from "react"
import { AuthContext } from "../context/AuthContext"

const Navbar = () => {
  const { user, logout } = useContext(AuthContext)
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate("/login") 
  }

  return (
    <nav className="navbar">
      <NavLink to="/" className="logo nav-link">
        EduTrack
      </NavLink>
      <ul className="nav-list">
        <li>
          <NavLink to="/" className={({ isActive }) => `nav-link${isActive ? " active" : ""}`}>Home</NavLink>
        </li>
        <li>
          <NavLink to="/courses" className={({ isActive }) => `nav-link nav-courses${isActive ? " active" : ""}`}>Courses</NavLink>
        </li>
        <li>
          <NavLink to="/about" className={({ isActive }) => `nav-link${isActive ? " active" : ""}`}>About</NavLink>
        </li>
        <li>
          <NavLink to="/contact" className={({ isActive }) => `nav-link${isActive ? " active" : ""}`}>Contact</NavLink>
        </li>
        {user ? (
          <>
            {user.role === "student" && (
              <li>
                <NavLink to="/profile" className={({ isActive }) => `nav-link nav-profile${isActive ? " active" : ""}`}>Profile</NavLink>
              </li>
            )}
            {user.role === "instructor" && (
              <li>
                <NavLink to="/dashboard" className={({ isActive }) => `nav-link${isActive ? " active" : ""}`}>Dashboard</NavLink>
              </li>
            )}
            <li>
              <button className="logout-btn" onClick={handleLogout}>
                Logout
              </button>
            </li>
          </>
        ) : (
          <>
            <li>
              <NavLink to="/login" className={({ isActive }) => `nav-link${isActive ? " active" : ""}`}>Login</NavLink>
            </li>
            <li>
              <NavLink to="/register" className={({ isActive }) => `nav-link${isActive ? " active" : ""}`}>Register</NavLink>
            </li>
          </>
        )}
      </ul>
    </nav>
  )
}

export default Navbar
