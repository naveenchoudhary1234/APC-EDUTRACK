package com.edutrack.model;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "enrollments")
public class Enrollment {
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    private Long id;

    @Column(name = "user_id", nullable = false)
    private Long userId;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "course_id", nullable = false)
    private Course course;

    @Column(name = "ENROLLMENT_DATE")
    private LocalDateTime enrolledAt;

    @Column(name = "STATUS")
    private String status;

    @Column(nullable = false)
    private int progress; // 0-100

    // Constructors
    public Enrollment() {
        this.enrolledAt = LocalDateTime.now();
        this.status = "ENROLLED";
        this.progress = 0;
    }

    public Enrollment(Long userId, Course course) {
        this.userId = userId;
        this.course = course;
        this.enrolledAt = LocalDateTime.now();
        this.status = "ENROLLED";
        this.progress = 0;
    }

    // Getters and setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public Long getUserId() { return userId; }
    public void setUserId(Long userId) { this.userId = userId; }

    public Course getCourse() { return course; }
    public void setCourse(Course course) { this.course = course; }

    public LocalDateTime getEnrolledAt() { return enrolledAt; }
    public void setEnrolledAt(LocalDateTime enrolledAt) { this.enrolledAt = enrolledAt; }

    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }

    public int getProgress() { return progress; }
    public void setProgress(int progress) { this.progress = progress; }

    @Override
    public String toString() {
        return "Enrollment{" +
                "id=" + id +
                ", userId=" + userId +
                ", courseId=" + (course != null ? course.getId() : null) +
                ", enrolledAt=" + enrolledAt +
                ", status='" + status + '\'' +
                ", progress=" + progress +
                '}';
    }
}
