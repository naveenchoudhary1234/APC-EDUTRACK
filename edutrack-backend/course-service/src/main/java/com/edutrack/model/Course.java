package com.edutrack.model;

import jakarta.persistence.*;
import com.fasterxml.jackson.annotation.JsonProperty;
import java.util.List;
import java.util.Map;

@Entity
@Table(name = "courses")
public class Course {
    @Id
    @GeneratedValue(strategy = GenerationType.SEQUENCE, generator = "course_seq")
    @SequenceGenerator(name = "course_seq", sequenceName = "course_seq", allocationSize = 1)
    private Long id;

    @Column(nullable = false)
    private String title;

    private String description;
    private String requirements;
    private String tags;
    private String imageUrl;
    private String duration;

    @Column(name = "published")
    private boolean published = false;

    @Column(name = "instructor_id")
    private Long instructorId;

    @Transient
    @JsonProperty("classSections")
    private List<ClassSection> classSections;

    // Removed bidirectional relationship for microservices

    // Constructors
    public Course() {}

    public Course(String title, String description, Long instructorId) {
        this.title = title;
        this.description = description;
        this.instructorId = instructorId;
    }

    // Getters and setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }

    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }

    public String getRequirements() { return requirements; }
    public void setRequirements(String requirements) { this.requirements = requirements; }

    public String getTags() { return tags; }
    public void setTags(String tags) { this.tags = tags; }

    public String getImageUrl() { return imageUrl; }
    public void setImageUrl(String imageUrl) { this.imageUrl = imageUrl; }

    public String getDuration() { return duration; }
    public void setDuration(String duration) { this.duration = duration; }

    public boolean isPublished() { return published; }
    public void setPublished(boolean published) { this.published = published; }

    public Long getInstructorId() { return instructorId; }
    public void setInstructorId(Long instructorId) { this.instructorId = instructorId; }

    @JsonProperty("instructor")
    public void setInstructor(Map<String, Object> instructor) {
        if (instructor != null && instructor.containsKey("id")) {
            this.instructorId = ((Number) instructor.get("id")).longValue();
        }
    }

    @Override
    public String toString() {
        return "Course{" +
                "id=" + id +
                ", title='" + title + '\'' +
                ", published=" + published +
                ", instructorId=" + instructorId +
                '}';
    }
}
