package com.edutrack.service;

import com.edutrack.model.Course;
import com.edutrack.model.ClassSection;
import com.edutrack.repository.CourseRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.util.List;
import java.util.Map;

@Service
public class CourseService {
    @Autowired
    private CourseRepository courseRepository;

    @Autowired
    private ClassSectionService classSectionService;

    @Autowired
    private RestTemplate restTemplate;

    public Course saveCourse(Course course) {
        return courseRepository.save(course);
    }

    public void saveSectionsForCourse(Long courseId, List<Map<String, Object>> sections) {
        for (Map<String, Object> sectionMap : sections) {
            String title = (String) sectionMap.get("title");
            String videoUrl = (String) sectionMap.get("videoUrl");
            if (title != null && !title.trim().isEmpty()) {
                ClassSection section = new ClassSection(title, videoUrl, courseId);
                classSectionService.saveSection(section);
            }
        }
    }

    public Course updateCourseWithSections(Long id, Course course) {
        Course existing = courseRepository.findById(id).orElse(null);
        if (existing == null) return null;

        existing.setTitle(course.getTitle());
        existing.setDescription(course.getDescription());
        existing.setRequirements(course.getRequirements());
        existing.setTags(course.getTags());
        existing.setImageUrl(course.getImageUrl());
        existing.setDuration(course.getDuration());
        existing.setPublished(course.isPublished());
        existing.setInstructorId(course.getInstructorId());

        // Sections are handled separately via ClassSectionService

        return courseRepository.save(existing);
    }

    public List<Course> getAllPublishedCourses() {
        return courseRepository.findByPublishedTrue();
    }

    public List<Course> getCoursesByInstructor(Long instructorId) {
        return courseRepository.findByInstructorId(instructorId);
    }

    public Course getCourseById(Long id) {
        return courseRepository.findById(id).orElse(null);
    }

    public List<ClassSection> getClassSectionsForCourse(Long courseId) {
        return classSectionService.getSectionsByCourseId(courseId);
    }

    public Course publishCourse(Course course) {
        course.setPublished(true);
        return courseRepository.save(course);
    }

    public int getEnrollmentCount(Long courseId) {
        try {
            String enrollmentServiceUrl = "http://localhost:8084/api/enrollments/course/" + courseId + "/count";
            Integer response = restTemplate.getForObject(enrollmentServiceUrl, Integer.class);
            return response != null ? response : 0;
        } catch (Exception e) {
            // Log error and return 0
            return 0;
        }
    }
}
