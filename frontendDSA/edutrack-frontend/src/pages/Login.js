"use client"

import { useState, useContext } from "react"
import API from "../api/axios"
import { AuthContext } from "../context/AuthContext"
import { useNavigate } from "react-router-dom"


const Login = () => {
  const [form, setForm] = useState({ email: "", password: "" })
  const { login } = useContext(AuthContext)
  const navigate = useNavigate()

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      const res = await API.post("/users/login", form)
      console.log("LOGIN RESPONSE:", res.data)
      if (!res.data) throw new Error("Invalid credentials")
      login(res.data)
      navigate("/")
    } catch (err) {
      alert("Login failed: " + (err.response?.data?.message || err.message))
    }
  }

  return (
    <form onSubmit={handleSubmit} className="form">
      <h2>Login</h2>
      <input type="email" name="email" placeholder="Email" onChange={handleChange} required />
      <input type="password" name="password" placeholder="Password" onChange={handleChange} required />
      <button type="submit">Login</button>
    </form>
  )
}

export default Login
