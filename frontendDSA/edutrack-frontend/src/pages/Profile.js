"use client"

import { useEffect, useState, useContext } from "react"
import Spinner from "../component/Spinner"
import API from "../api/axios"
import { AuthContext } from "../context/AuthContext"
import CoursePlayer from "./CoursePlayer"

const Profile = () => {
  const [enrolled, setEnrolled] = useState([])
  const [loading, setLoading] = useState(false)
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
    if (!user) return
    setLoading(true)
    API.get(`/enrollments/user/${user.id}`)
      .then((res) => setEnrolled(res.data.map((e) => e.course)))
      .catch(() => setEnrolled([]))
      .finally(() => setLoading(false))
  }, [user])

  return (
    <div className="container">
      <h2>My Courses</h2>
      {loading && <Spinner />}
      {!loading && (playing ? (
        <>
          <button onClick={() => setPlaying(null)} className="back-btn">
            Back to My Courses
          </button>
          <CoursePlayer courseId={playing} />
        </>
      ) : (
        <div className="course-list">
          {enrolled.filter(c => c).length > 0 ? (
            enrolled.filter(c => c).map((c, index) => (
              <div className="course-card" key={c.id + '-' + index}>
                <img src={getRandomCourseImage(c.id)} alt={c.title} className="course-image" />
                <div className="course-content">
                  <h3>{c.title}</h3>
                  <p className="desc">{c.description}</p>
                  <button onClick={() => setPlaying(c.id)}>Study</button>
                </div>
              </div>
            ))
          ) : (
            <p>You are not enrolled in any courses yet.</p>
          )}
        </div>
      ))}
    </div>
  )
}

export default Profile
