package com.edutrack.model;

import jakarta.persistence.*;

@Entity
@Table(name = "class_sections")
public class ClassSection {
    @Id
    @GeneratedValue(strategy = GenerationType.SEQUENCE, generator = "class_section_seq")
    @SequenceGenerator(name = "class_section_seq", sequenceName = "class_section_seq", allocationSize = 1)
    private Long id;

    @Column(nullable = false)
    private String title;

    @Column(name = "video_url")
    private String videoUrl;

    @Column(name = "course_id")
    private Long courseId;

    // Constructors
    public ClassSection() {}

    public ClassSection(String title, String videoUrl, Long courseId) {
        this.title = title;
        this.videoUrl = videoUrl;
        this.courseId = courseId;
    }

    // Getters and setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }

    public String getVideoUrl() { return videoUrl; }
    public void setVideoUrl(String videoUrl) {
        // Validate video URL for microservices
        if (videoUrl != null) {
            String url = videoUrl.toLowerCase();
            if (url.startsWith("blob:") || url.startsWith("c:\\") ||
                url.startsWith("http://localhost:3000") || url.contains("file://")) {
                this.videoUrl = null; // Invalid URL, set to null
            } else {
                this.videoUrl = videoUrl;
            }
        } else {
            this.videoUrl = null;
        }
    }

    public Long getCourseId() { return courseId; }
    public void setCourseId(Long courseId) { this.courseId = courseId; }

    // Helper methods for microservices
    public boolean hasVideo() {
        return videoUrl != null && !videoUrl.trim().isEmpty();
    }

    public boolean isVideoUrlValid() {
        if (videoUrl == null || videoUrl.trim().isEmpty()) {
            return false;
        }

        String url = videoUrl.toLowerCase();
        // Valid URLs: HTTP/HTTPS, YouTube, Vimeo, or local /videos/ path
        return url.startsWith("http://") || url.startsWith("https://") ||
               url.startsWith("/videos/") || url.contains("youtube.com") ||
               url.contains("youtu.be") || url.contains("vimeo.com");
    }

    @Override
    public String toString() {
        return "ClassSection{" +
                "id=" + id +
                ", title='" + title + '\'' +
                ", hasVideo=" + hasVideo() +
                ", courseId=" + courseId +
                '}';
    }
}
