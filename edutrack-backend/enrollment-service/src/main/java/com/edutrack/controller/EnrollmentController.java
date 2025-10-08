package com.edutrack.controller;

import com.edutrack.model.Enrollment;
import com.edutrack.service.EnrollmentService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/enrollments")
public class EnrollmentController {

    @Autowired
    private EnrollmentService enrollmentService;

    // New endpoint for course service to get enrollment count
    @GetMapping("/course/{courseId}/count")
    public ResponseEntity<Integer> getEnrollmentCountByCourse(@PathVariable("courseId") Long courseId) {
        int count = enrollmentService.getEnrollmentCountByCourse(courseId);
        return ResponseEntity.ok(count);
    }

    @GetMapping("/user/{userId}")
    public ResponseEntity<?> getEnrollmentsByUser(@PathVariable("userId") Long userId, @RequestHeader(value = "Authorization", required = false) String authHeader) {
        if (!isAuthorized(authHeader)) {
            return ResponseEntity.status(401).body("Unauthorized");
        }
        List<Enrollment> enrollments = enrollmentService.listByUserId(userId);
        return ResponseEntity.ok(enrollments);
    }

    @PostMapping
    public ResponseEntity<?> createEnrollment(@RequestBody java.util.Map<String, Long> request, @RequestHeader(value = "Authorization", required = false) String authHeader) {
        if (!isAuthorized(authHeader)) {
            return ResponseEntity.status(401).body("Unauthorized");
        }
        Long userId = request.get("userId");
        Long courseId = request.get("courseId");
        Enrollment saved = enrollmentService.saveEnrollment(userId, courseId);
        return ResponseEntity.status(201).body(saved);
    }

    @PutMapping("/{id}/progress")
    public ResponseEntity<?> updateProgress(@PathVariable("id") Long id, @RequestParam int progress, @RequestHeader(value = "Authorization", required = false) String authHeader) {
        if (!isAuthorized(authHeader)) {
            return ResponseEntity.status(401).body("Unauthorized");
        }
        Enrollment updated = enrollmentService.updateProgress(id, progress);
        if (updated == null) return ResponseEntity.status(404).body("Enrollment not found");
        return ResponseEntity.ok(updated);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteEnrollment(@PathVariable("id") Long id, @RequestHeader(value = "Authorization", required = false) String authHeader) {
        if (!isAuthorized(authHeader)) {
            return ResponseEntity.status(401).body("Unauthorized");
        }
        enrollmentService.deleteEnrollment(id);
        return ResponseEntity.ok("Enrollment deleted");
    }

    @GetMapping("/{userId}/{courseId}")
    public ResponseEntity<?> getEnrollment(@PathVariable("userId") Long userId, @PathVariable("courseId") Long courseId, @RequestHeader(value = "Authorization", required = false) String authHeader) {
        if (!isAuthorized(authHeader)) {
            return ResponseEntity.status(401).body("Unauthorized");
        }
        Enrollment enrollment = enrollmentService.findByUserIdAndCourseId(userId, courseId);
        if (enrollment == null) return ResponseEntity.status(404).body("Enrollment not found");
        return ResponseEntity.ok(enrollment);
    }

    private boolean isAuthorized(String authHeader) {
        if (authHeader == null || !authHeader.startsWith("Bearer ")) {
            return false;
        }
        // For simplicity, assume token is valid if present.
        return true;
    }
}
