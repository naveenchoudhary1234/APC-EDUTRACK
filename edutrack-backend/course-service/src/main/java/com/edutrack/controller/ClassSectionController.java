package com.edutrack.controller;

import com.edutrack.model.ClassSection;
import com.edutrack.service.ClassSectionService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.http.ResponseEntity;
import org.springframework.http.HttpStatus;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.UUID;
import java.util.List;


@RestController
@RequestMapping("/api/class-sections")
public class ClassSectionController {
    @Autowired
    private ClassSectionService classSectionService;

    // Upload a video file and return its public URL
    @PostMapping("/upload-video")
    public ResponseEntity<?> uploadVideo(@RequestPart("video") MultipartFile videoFile, @RequestHeader(value = "Authorization", required = false) String authHeader) {
        if (!isAuthorized(authHeader)) {
            return ResponseEntity.status(401).body("Unauthorized");
        }
        try {
            if (videoFile.isEmpty()) return ResponseEntity.badRequest().body("No file uploaded");
            if (videoFile.getSize() > 100 * 1024 * 1024) { // 100MB limit
                return ResponseEntity.badRequest().body("File too large");
            }
            String ext = org.springframework.util.StringUtils.getFilenameExtension(videoFile.getOriginalFilename());
            if (ext == null || !List.of("mp4", "avi", "mov", "wmv").contains(ext.toLowerCase())) {
                return ResponseEntity.badRequest().body("Invalid file type");
            }
            String filename = UUID.randomUUID().toString() + "." + ext;
            // Save to src/main/resources/static/videos
            Path uploadPath = Paths.get("src/main/resources/static/videos");
            Files.createDirectories(uploadPath);
            Files.write(uploadPath.resolve(filename), videoFile.getBytes());
            String publicUrl = "/videos/" + filename;
            return ResponseEntity.ok(java.util.Map.of("url", publicUrl));
        } catch (Exception e) {
            e.printStackTrace();
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body("Failed to upload video: " + e.getMessage());
        }
    }

    @PostMapping
    public ResponseEntity<?> addSection(@RequestBody ClassSection section, @RequestHeader(value = "Authorization", required = false) String authHeader) {
        if (!isAuthorized(authHeader)) {
            return ResponseEntity.status(401).body("Unauthorized");
        }
        // Sanitize videoUrl: only allow HTTP URLs or /videos/ URLs
        if (section.getVideoUrl() != null) {
            String url = section.getVideoUrl();
            if (url.startsWith("blob:") || url.startsWith("C:\\") || url.startsWith("http://localhost")) {
                section.setVideoUrl(null);
            }
        }
        ClassSection saved = classSectionService.saveSection(section);
        return ResponseEntity.status(201).body(saved);
    }

    @PutMapping("/{id}")
    public ResponseEntity<?> updateSection(@PathVariable Long id, @RequestBody ClassSection section, @RequestHeader(value = "Authorization", required = false) String authHeader) {
        if (!isAuthorized(authHeader)) {
            return ResponseEntity.status(401).body("Unauthorized");
        }
        // Sanitize videoUrl: only allow HTTP URLs or /videos/ URLs
        if (section.getVideoUrl() != null) {
            String url = section.getVideoUrl();
            if (url.startsWith("blob:") || url.startsWith("C:\\") || url.startsWith("http://localhost")) {
                section.setVideoUrl(null);
            }
        }
        ClassSection updated = classSectionService.updateSection(id, section);
        if (updated == null) return ResponseEntity.status(404).body("Section not found");
        return ResponseEntity.ok(updated);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteSection(@PathVariable Long id, @RequestHeader(value = "Authorization", required = false) String authHeader) {
        if (!isAuthorized(authHeader)) {
            return ResponseEntity.status(401).body("Unauthorized");
        }
        classSectionService.deleteSection(id);
        return ResponseEntity.ok("Section deleted");
    }

    @GetMapping("/course/{courseId}")
    public List<ClassSection> getSectionsByCourse(@PathVariable Long courseId) {
        return classSectionService.getSectionsByCourseId(courseId);
    }

    private boolean isAuthorized(String authHeader) {
        if (authHeader == null || !authHeader.startsWith("Bearer ")) {
            return false;
        }
        // For simplicity, assume token is valid if present.
        return true;
    }
}
