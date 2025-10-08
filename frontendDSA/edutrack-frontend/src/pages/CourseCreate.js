"use client"

import { useState } from "react"
import API from "../api/axios"

const initialCourse = {
  title: "",
  tags: "",
  description: "",
  requirements: "",
  imageUrl: "",
  imageFile: null,
  classSections: [],
}

const CourseCreate = ({ user, onCreated }) => {
  const [step, setStep] = useState(1)
  const [course, setCourse] = useState(initialCourse)
  const [section, setSection] = useState({ title: "", videoUrl: "", videoFile: null })
  const [saving, setSaving] = useState(false)

  const handleCourseChange = (e) => {
    setCourse({ ...course, [e.target.name]: e.target.value })
  }

  const handleImageFile = (e) => {
    const file = e.target.files[0]
    if (!file) return
    const url = URL.createObjectURL(file)
    setCourse({ ...course, imageUrl: url, imageFile: file })
  }


  const handleSectionChange = (e) => {
    setSection({ ...section, [e.target.name]: e.target.value })
  }

  const handleVideoFile = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    // Upload to backend
    const formData = new FormData();
    formData.append('video', file);
    try {
  const res = await API.post('/class-sections/upload-video', formData);
      setSection({ ...section, videoUrl: res.data.url, videoFile: file });
    } catch (err) {
      alert('Video upload failed');
    }
  }

  const addSection = () => {
    if (!section.title || !section.videoUrl) return
    setCourse({
      ...course,
      classSections: [...course.classSections, { ...section }]
    })
    setSection({ title: "", videoUrl: "", videoFile: null })
  }

  const removeSection = (idx) => {
    setCourse({
      ...course,
      classSections: course.classSections.filter((_, i) => i !== idx)
    })
  }

  // Step 3: Save & Publish
  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      // Prepare course data for backend (excluding imageFile/videoFile objects)
      const courseData = {
        title: course.title,
        tags: course.tags,
        description: course.description,
        requirements: course.requirements,
        instructor: { id: user.id },
        classSections: course.classSections.map(s => ({ title: s.title, videoUrl: s.videoUrl }))
      };

      const formData = new FormData();
      // Send course as plain JSON string (not Blob)
      formData.append('course', JSON.stringify(courseData));
      // Image file (optional)
      if (course.imageFile) formData.append('file', course.imageFile);
      // Video files for each section (optional)
      course.classSections.forEach((s, idx) => {
        if (s.videoFile) {
          formData.append(`video${idx}`, s.videoFile);
        }
      });

      const res = await API.post('/courses', formData);
      await API.post(`/courses/${res.data.id}/publish`);
      setSaving(false);
      if (onCreated) onCreated();
      alert('Course published!');
    } catch (err) {
      setSaving(false);
      // Log error details for debugging
      if (err.response && err.response.data) {
        console.error('Backend error:', err.response.data);
        alert('Error: ' + (err.response.data.error || err.response.data.message || err.message) + '\nDetails: ' + (err.response.data.details || ''));
      } else {
        console.error('Unknown error:', err);
        alert('Error: ' + err.message);
      }
    }
  }

  return (
    <div className="form" style={{ maxWidth: 600 }}>
      <h2>Create New Course</h2>

      {step === 1 && (
        <>
          <input name="title" placeholder="Course Title" value={course.title} onChange={handleCourseChange} required />
          <input name="tags" placeholder="Tags (comma separated)" value={course.tags} onChange={handleCourseChange} />
          <div style={{ margin: '10px 0' }}>
            <label>Course Image: </label>
            <input type="file" accept="image/*" onChange={handleImageFile} />
            {course.imageUrl && <img src={course.imageUrl} alt="preview" style={{ maxWidth: 100, display: 'block', marginTop: 8 }} />}
          </div>
          <textarea
            name="description"
            placeholder="Description"
            value={course.description}
            onChange={handleCourseChange}
          />
          <textarea
            name="requirements"
            placeholder="Requirements"
            value={course.requirements}
            onChange={handleCourseChange}
          />
          <button type="button" onClick={() => setStep(2)}>Next: Add Classes</button>
        </>
      )}

      {step === 2 && (
        <>
          <h3>Add Class Sections</h3>
          <input name="title" placeholder="Class Title/Topic" value={section.title} onChange={handleSectionChange} />
          <div style={{ margin: '10px 0' }}>
            <label>Class Video: </label>
            <input type="file" accept="video/*" onChange={handleVideoFile} />
            {section.videoUrl && <video src={section.videoUrl} controls width="180" style={{ display: 'block', marginTop: 8 }} />}
          </div>
          <button type="button" onClick={addSection}>Add Class</button>
          <ul>
            {course.classSections.map((s, i) => (
              <li key={i}>
                {s.title} <button type="button" onClick={() => removeSection(i)}>Remove</button>
              </li>
            ))}
          </ul>
          <button type="button" onClick={() => setStep(1)}>Back</button>
          <button type="button" onClick={() => setStep(3)} disabled={course.classSections.length === 0}>Next: Review & Publish</button>
        </>
      )}

      {step === 3 && (
        <form onSubmit={handleSubmit}>
          <h3>Review & Publish</h3>
          <div><b>Title:</b> {course.title}</div>
          <div><b>Tags:</b> {course.tags}</div>
          <div><b>Description:</b> {course.description}</div>
          <div><b>Requirements:</b> {course.requirements}</div>
          <div>
            <b>Image:</b> <img src={course.imageUrl || "/placeholder.svg"} alt="course" style={{ maxWidth: 120 }} />
          </div>
          <div>
            <b>Classes:</b>
            <ul>
              {course.classSections.map((s, i) => (
                <li key={i}>
                  {s.title} -{" "}
                  {s.videoUrl && (
                    <a
                      href={s.videoUrl.startsWith('/videos/') ? 'http://localhost:8081' + s.videoUrl : s.videoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Video
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>
          <button type="button" onClick={() => setStep(2)}>Back</button>
          <button type="submit" disabled={saving}>{saving ? "Publishing..." : "Publish Course"}</button>
        </form>
      )}
    </div>
  )
}

export default CourseCreate
