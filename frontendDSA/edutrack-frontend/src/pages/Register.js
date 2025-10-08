"use client"

import { useState } from "react"
import API from "../api/axios"
import { useNavigate } from "react-router-dom"


const Register = () => {
  const [form, setForm] = useState({ name: "", email: "", password: "", role: "student" })
  const navigate = useNavigate()

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      await API.post("/users/register", form)
      alert("Registration successful! Please login.")
      navigate("/login")
    } catch (err) {
      alert("Registration failed: " + (err.response?.data?.message || err.message))
    }
  }

  return (
    <form onSubmit={handleSubmit} className="form">
      <h2>Register</h2>
      <input type="text" name="name" placeholder="Name" onChange={handleChange} required />
      <input type="email" name="email" placeholder="Email" onChange={handleChange} required />
      <input type="password" name="password" placeholder="Password" onChange={handleChange} required />
      <select name="role" onChange={handleChange}>
        <option value="student">Student</option>
        <option value="instructor">Instructor</option>
      </select>
      <button type="submit">Register</button>
    </form>
  )
}

export default Register
