"use client"

import { useEffect, useState } from "react"
import API from "../api/axios"

const CoursePlayer = ({ courseId }) => {
  const [course, setCourse] = useState(null)
  const [sections, setSections] = useState([])
  const [selected, setSelected] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    setLoading(true)
    setError(null)
    const fetchData = async () => {
      try {
        const [courseRes, sectionsRes] = await Promise.all([
          API.get(`/courses/${courseId}`),
          API.get(`/courses/${courseId}/sections`)
        ])
        setCourse(courseRes.data)
        setSections(sectionsRes.data)
      } catch (err) {
        setError("Failed to load course data.")
      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [courseId])

  if (loading) return <div className="container">Loading course...</div>
  if (error) return <div className="container">{error}</div>
  if (!course) return <div className="container">Course not found.</div>

  return (
    <div className="container">
      <h2>{course.title}</h2>
      {course.imageUrl && <img src={course.imageUrl} alt="course" style={{ maxWidth: 200 }} />}
      <p>{course.description}</p>
      <h3>Classes</h3>
      <ul>
        {sections.map((s) => (
          <li key={s.id}>
            <button onClick={() => setSelected(s)}>{s.title}</button>
          </li>
        ))}
      </ul>
      {selected && (
        <div style={{ marginTop: 20 }}>
          <h4>{selected.title}</h4>
          {renderVideo(selected.videoUrl)}
        </div>
      )}
    </div>
  )
}

// Helper function outside component
function renderVideo(url) {
  console.log('Video URL received:', url); // Debug log

  if (!url) return <div>No video available.</div>;

  // YouTube
  const ytMatch = url.match(/(?:youtu.be\/|youtube.com\/(?:embed\/|v\/|watch\?v=|watch\?.+&v=))([\w-]{11})/);
  if (ytMatch) {
    return (
      <div style={{ position: 'relative', paddingBottom: '56.25%', height: 0, marginBottom: 16 }}>
        <iframe
          src={`https://www.youtube.com/embed/${ytMatch[1]}`}
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          title="YouTube video player"
          style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' }}
        />
      </div>
    );
  }

  // Vimeo
  const vimeoMatch = url.match(/vimeo.com\/(\d+)/);
  if (vimeoMatch) {
    return (
      <div style={{ position: 'relative', paddingBottom: '56.25%', height: 0, marginBottom: 16 }}>
        <iframe
          src={`https://player.vimeo.com/video/${vimeoMatch[1]}`}
          frameBorder="0"
          allow="autoplay; fullscreen; picture-in-picture"
          allowFullScreen
          title="Vimeo video player"
          style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' }}
        />
      </div>
    );
  }

  // Direct video file
  if (url.match(/\.(mp4|webm|ogg)$/i)) {
    // Videos are served by the backend server
    const backendUrl = 'http://localhost:8083';
    const src = backendUrl + url;

    console.log('Video source URL:', src); // Debug log

    return (
      <div style={{ marginBottom: 16 }}>
        <video
          src={src}
          controls
          width="100%"
          height="auto"
          style={{
            borderRadius: 12,
            boxShadow: '0 2px 16px rgba(0,0,0,0.12)',
            maxWidth: '800px'
          }}
          onError={(e) => {
            console.error('Video failed to load:', e);
            e.target.style.display = 'none';
            const errorMsg = document.createElement('div');
            errorMsg.textContent = 'Video failed to load. Please check the video URL.';
            errorMsg.style.color = 'red';
            errorMsg.style.padding = '20px';
            errorMsg.style.background = '#ffe6e6';
            errorMsg.style.borderRadius = '8px';
            e.target.parentNode.appendChild(errorMsg);
          }}
          onLoadStart={() => console.log('Video started loading')}
          onCanPlay={() => console.log('Video can play')}
        >
          Your browser does not support the video tag.
        </video>
      </div>
    );
  }

  // If URL doesn't match any pattern, try to render it as a direct video anyway
  if (url.includes('http') || url.includes('https')) {
    console.log('Trying to render as direct video URL:', url);
    return (
      <div style={{ marginBottom: 16 }}>
        <video
          src={url}
          controls
          width="100%"
          height="auto"
          style={{
            borderRadius: 12,
            boxShadow: '0 2px 16px rgba(0,0,0,0.12)',
            maxWidth: '800px'
          }}
          onError={(e) => {
            console.error('Video failed to load:', e);
            e.target.style.display = 'none';
            const errorMsg = document.createElement('div');
            errorMsg.textContent = `Video failed to load. URL: ${url}`;
            errorMsg.style.color = 'red';
            errorMsg.style.padding = '20px';
            errorMsg.style.background = '#ffe6e6';
            errorMsg.style.borderRadius = '8px';
            e.target.parentNode.appendChild(errorMsg);
          }}
        >
          Your browser does not support the video tag.
        </video>
      </div>
    );
  }

  return <div>Unsupported video format or invalid URL: {url}</div>;
}

export default CoursePlayer
