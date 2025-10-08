package com.edutrack.controller;

import com.edutrack.model.Course;
import com.edutrack.service.CourseService;
import com.edutrack.dto.UserDTO;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.client.RestTemplate;
import org.springframework.web.multipart.MultipartFile;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/courses")
public class CourseController {
    private final Logger logger = LoggerFactory.getLogger(CourseController.class);

    @Autowired
    private CourseService courseService;

    @Autowired
    private RestTemplate restTemplate;

    @PostMapping(consumes = {"multipart/form-data"})
    public ResponseEntity<?> createCourse(
            @RequestPart("course") String courseJson,
            @RequestPart(value = "file", required = false) MultipartFile file,
            @RequestHeader(value = "Authorization", required = false) String authHeader) {
        if (!isAuthorized(authHeader)) {
            return ResponseEntity.status(401).body(Map.of("message", "Unauthorized"));
        }
        logger.info("Received course create request: {}", courseJson);
        com.fasterxml.jackson.databind.ObjectMapper mapper = new com.fasterxml.jackson.databind.ObjectMapper();
        Map<String, Object> jsonMap;
        try {
            jsonMap = mapper.readValue(courseJson, Map.class);
        } catch (Exception e) {
            logger.error("Failed to parse course JSON: {}", e.getMessage());
            return ResponseEntity.badRequest().body(Map.of("error", "Invalid course data", "details", e.getMessage()));
        }

        String title = (String) jsonMap.get("title");
        if (title == null || title.isEmpty()) {
            return ResponseEntity.badRequest().body(Map.of("error", "Missing required field: title"));
        }

        Long instructorId = null;
        if (jsonMap.containsKey("instructor")) {
            Map<String, Object> instructorMap = (Map<String, Object>) jsonMap.get("instructor");
            if (instructorMap.containsKey("id")) {
                instructorId = ((Number) instructorMap.get("id")).longValue();
            }
        }
        if (instructorId == null) {
            return ResponseEntity.badRequest().body(Map.of("error", "Missing instructor ID"));
        }

        // TODO: Validate instructor exists via User Service
        // For now, skip validation

        Course course = new Course();
        course.setTitle(title);
        course.setDescription((String) jsonMap.get("description"));
        course.setRequirements((String) jsonMap.get("requirements"));
        course.setTags((String) jsonMap.get("tags"));
        course.setDuration((String) jsonMap.get("duration"));
        course.setInstructorId(instructorId);

        // Handle file upload
        if (file != null && !file.isEmpty()) {
            if (file.getSize() > 10 * 1024 * 1024) { // 10MB limit
                return ResponseEntity.badRequest().body(Map.of("error", "File too large"));
            }
            String contentType = file.getContentType();
            if (contentType == null || !contentType.startsWith("image/")) {
                return ResponseEntity.badRequest().body(Map.of("error", "Only image files allowed"));
            }
            try {
                String fileName = System.currentTimeMillis() + "_" + file.getOriginalFilename();
                Path uploadPath = Paths.get("src/main/resources/static/images");
                Files.createDirectories(uploadPath);
                Files.write(uploadPath.resolve(fileName), file.getBytes());
                course.setImageUrl("/images/" + fileName);
            } catch (IOException e) {
                logger.error("Failed to save file: {}", e.getMessage());
                return ResponseEntity.status(500).body(Map.of("error", "Failed to save image"));
            }
        }

        Course savedCourse = courseService.saveCourse(course);

        // Handle class sections
        @SuppressWarnings("unchecked")
        List<Map<String, Object>> sections = (List<Map<String, Object>>) jsonMap.get("classSections");
        if (sections != null && !sections.isEmpty()) {
            courseService.saveSectionsForCourse(savedCourse.getId(), sections);
        }

        logger.info("Course saved id={} title={} instructorId={}", savedCourse.getId(), savedCourse.getTitle(), savedCourse.getInstructorId());
        return ResponseEntity.status(201).body(savedCourse);
    }

    @PutMapping("/{id}")
    public ResponseEntity<?> updateCourse(@PathVariable("id") Long id, @RequestBody Course course, @RequestHeader(value = "Authorization", required = false) String authHeader) {
        if (!isAuthorized(authHeader)) {
            return ResponseEntity.status(401).body(Map.of("message", "Unauthorized"));
        }
        Course updated = courseService.updateCourseWithSections(id, course);
        if (updated == null) return ResponseEntity.status(404).body(Map.of("message", "Course not found"));
        return ResponseEntity.ok(updated);
    }

    @GetMapping
    public List<Map<String, Object>> getAllPublishedCourses() {
        List<Course> courses = courseService.getAllPublishedCourses();
        List<Map<String, Object>> out = new java.util.ArrayList<>();
        for (Course c : courses) {
            int enrolledCount = courseService.getEnrollmentCount(c.getId());
            java.util.Map<String, Object> dto = new java.util.HashMap<>();
            dto.put("id", c.getId());
            dto.put("title", c.getTitle());
            dto.put("description", c.getDescription());
            dto.put("published", c.isPublished());
            dto.put("enrolledCount", enrolledCount);
            out.add(dto);
        }
        return out;
    }

    @GetMapping("/instructor/{instructorId}")
    public List<Map<String, Object>> getCoursesByInstructor(@PathVariable("instructorId") Long instructorId, @RequestHeader(value = "Authorization", required = false) String authHeader) {
        if (!isAuthorized(authHeader)) {
            throw new RuntimeException("Unauthorized");
        }
        List<Course> courses = courseService.getCoursesByInstructor(instructorId);
        List<Map<String, Object>> out = new java.util.ArrayList<>();
        for (Course c : courses) {
            // Get enrollment count from Enrollment Service
            int enrolledCount = getEnrollmentCount(c.getId());
            java.util.Map<String, Object> dto = new java.util.HashMap<>();
            dto.put("id", c.getId());
            dto.put("title", c.getTitle());
            dto.put("description", c.getDescription());
            dto.put("published", c.isPublished());
            dto.put("enrolledCount", enrolledCount);
            out.add(dto);
        }
        return out;
    }

    private int getEnrollmentCount(Long courseId) {
        try {
            String enrollmentServiceUrl = "http://localhost:8084/api/enrollments/course/" + courseId + "/count";
            ResponseEntity<Integer> response = restTemplate.getForEntity(enrollmentServiceUrl, Integer.class);
            return response.getBody() != null ? response.getBody() : 0;
        } catch (Exception e) {
            logger.error("Failed to get enrollment count for course {}: {}", courseId, e.getMessage());
            return 0;
        }
    }

    @GetMapping("/{id}")
    public ResponseEntity<?> getCourseById(@PathVariable("id") Long id) {
        Course c = courseService.getCourseById(id);
        if (c == null) return ResponseEntity.status(404).body(Map.of("message", "Course not found"));
        return ResponseEntity.ok(c);
    }

    @GetMapping("/{id}/sections")
    public ResponseEntity<?> getClassSectionsForCourse(@PathVariable("id") Long id) {
        List<?> sections = courseService.getClassSectionsForCourse(id);
        return ResponseEntity.ok(sections);
    }

    @PostMapping("/{id}/publish")
    public ResponseEntity<?> publishCourse(@PathVariable("id") Long id, @RequestHeader(value = "Authorization", required = false) String authHeader) {
        if (!isAuthorized(authHeader)) {
            return ResponseEntity.status(401).body(Map.of("message", "Unauthorized"));
        }
        try {
            Course c = courseService.getCourseById(id);
            if (c == null) return ResponseEntity.status(404).body(Map.of("message", "Course not found"));
            Course published = courseService.publishCourse(c);
            logger.info("Course published id={} title={}", published.getId(), published.getTitle());
            return ResponseEntity.ok(published);
        } catch (Exception e) {
            logger.error("Error publishing course {}: {}", id, e.getMessage(), e);
            return ResponseEntity.status(500).body(Map.of(
                "error", "Failed to publish course",
                "details", e.getMessage()
            ));
        }
    }

    private boolean isAuthorized(String authHeader) {
        if (authHeader == null || !authHeader.startsWith("Bearer ")) {
            return false;
        }
        // For simplicity, assume token is valid if present. In real app, validate with user-service.
        return true;
    }
}
