"use client"

import { useEffect, useState, useContext } from "react"
import Spinner from "../component/Spinner"
import API from "../api/axios"
import { AuthContext } from "../context/AuthContext"
import CourseCreate from "./CourseCreate"

const Dashboard = () => {
  const [courses, setCourses] = useState([])
  const [loading, setLoading] = useState(false)
  const [showCreate, setShowCreate] = useState(false)
  const { user } = useContext(AuthContext)

  useEffect(() => {
    if (!user) return
    setLoading(true)
    API.get(`/courses/instructor/${user.id}`)
      .then((res) => setCourses(res.data))
      .catch(() => setCourses([]))
      .finally(() => setLoading(false))
  }, [user])

  const refreshCourses = () => {
    if (!user) return
    setLoading(true)
    API.get(`/courses/instructor/${user.id}`)
      .then((res) => setCourses(res.data))
      .catch(() => setCourses([]))
      .finally(() => setLoading(false))
  }

  // Calculate total enrolled students across all courses
  const totalEnrolled = courses.reduce((sum, c) => sum + (c.enrolledCount || 0), 0);

  return (
    <div className="container">
      <h2>Instructor Dashboard</h2>
      {!loading && (
        <div style={{ marginBottom: '1rem', fontWeight: 'bold', fontSize: '1.1rem' }}>
          Total Enrolled Students: {totalEnrolled}
        </div>
      )}
      {loading && <Spinner />}
      {!loading && (showCreate ? (
        <CourseCreate
          user={user}
          onCreated={() => {
            setShowCreate(false)
            refreshCourses()
          }}
        />
      ) : (
        <>
          <button onClick={() => setShowCreate(true)} className="create-btn">
            Create New Course
          </button>
          <h3>My Courses</h3>
          <div className="course-list">
            {courses.length > 0 ? (
              courses.map((c) => (
                <div className="course-card" key={c.id}>
                  <h4>{c.title}</h4>
                  <p className="desc">Enrolled Students: {c.enrolledCount}</p>
                </div>
              ))
            ) : (
              <p>No courses created yet.</p>
            )}
          </div>
        </>
      ))}
    </div>
  )
}

export default Dashboard
