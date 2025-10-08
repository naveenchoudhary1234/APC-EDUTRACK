"use client"

import { useEffect, useState, useContext } from "react"
import Spinner from "../component/Spinner"
import API from "../api/axios"
import { AuthContext } from "../context/AuthContext"
import CoursePlayer from "./CoursePlayer"

const Courses = () => {
  const [courses, setCourses] = useState([])
  const [loading, setLoading] = useState(false)
  const [enrolledIds, setEnrolledIds] = useState([])
  const [playing, setPlaying] = useState(null)
  const { user } = useContext(AuthContext)

  // Function to get random education-themed image
  const getRandomCourseImage = (courseId) => {
    const educationImages = [
      'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=400&h=200&fit=crop',
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=200&fit=crop',
      'https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=400&h=200&fit=crop',
      'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=400&h=200&fit=crop',
      'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=400&h=200&fit=crop',
      'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400&h=200&fit=crop',
      'https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=400&h=200&fit=crop',
      'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=200&fit=crop',
      'https://images.unsplash.com/photo-1552664730-d307ca884978?w=400&h=200&fit=crop',
      'https://images.unsplash.com/photo-1544717297-fa95b6ee9643?w=400&h=200&fit=crop'
    ];
    // Use courseId to get consistent random image for each course
    const index = courseId % educationImages.length;
    return educationImages[index];
  };

  
  useEffect(() => {
    let cancel = false
    const fetchCourses = async () => {
      setLoading(true)
      try {
        const res = await API.get("/courses")
        if (!cancel) {
          if (Array.isArray(res.data)) setCourses(res.data)
          else if (res.data && Array.isArray(res.data.courses)) setCourses(res.data.courses)
          else setCourses([])
        }
      } catch (err) {
        if (!cancel) setCourses([])
        console.error("Error fetching courses:", err)
      } finally {
        if (!cancel) setLoading(false)
      }
    }
    fetchCourses()
    return () => { cancel = true }
  }, [])


  useEffect(() => {
    if (!user || user.role !== "student") return
    let cancel = false
    const fetchEnrollments = async () => {
      try {
        const res = await API.get(`/enrollments/user/${user.id}`)
        if (!cancel) setEnrolledIds(res.data.filter(e => e.course).map((e) => e.course.id))
      } catch (err) {
        if (!cancel) setEnrolledIds([])
        console.error("Error fetching enrollments:", err)
      }
    }
    fetchEnrollments()
    return () => { cancel = true }
  }, [user])

  // Enroll in a course
  const enroll = async (courseId) => {
    if (!user) return
    try {
      await API.post(`/enrollments`, { userId: user.id, courseId })
      setEnrolledIds((prev) => [...prev, courseId])
    } catch (err) {
      console.error("Error enrolling:", err)
      alert("Could not enroll. Maybe already enrolled.")
    }
  }

  return (
    <div className="container">
      <h2>Available Courses</h2>
      {loading ? (
        <Spinner />
      ) : playing ? (
        <>
          <button onClick={() => setPlaying(null)} className="back-btn">
            Back to Courses
          </button>
          <CoursePlayer courseId={playing} />
        </>
      ) : (
        <div className="course-list">
          {courses.length > 0 ? (
            courses.map((c) => (
              <div className="course-card" key={c.id}>
                <img src={getRandomCourseImage(c.id)} alt={c.title} className="course-image" />
                <div className="course-content">
                  <h3>{c.title}</h3>
                  <p className="desc">{c.description}</p>
                  {user?.role === "student" && (
                    enrolledIds.includes(c.id) ? (
                      <button onClick={() => setPlaying(c.id)}>Go to Course</button>
                    ) : (
                      <button onClick={() => enroll(c.id)}>Enroll</button>
                    )
                  )}
                </div>
              </div>
            ))
          ) : (
            <p>No courses found.</p>
          )}
        </div>
      )}
    </div>
  )
}

export default Courses
