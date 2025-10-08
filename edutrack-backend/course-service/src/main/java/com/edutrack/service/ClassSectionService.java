package com.edutrack.service;

import com.edutrack.model.ClassSection;
import com.edutrack.repository.ClassSectionRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ClassSectionService {

    @Autowired
    private ClassSectionRepository classSectionRepository;

    public ClassSection saveSection(ClassSection section) {
        // Clean invalid video URLs before saving
        if (section.getVideoUrl() != null) {
            String videoUrl = section.getVideoUrl().toLowerCase();
            if (videoUrl.startsWith("blob:") || videoUrl.startsWith("c:\\") ||
                videoUrl.startsWith("http://localhost:3000") ||
                videoUrl.contains("file://")) {
                section.setVideoUrl(null);
            }
        }
        return classSectionRepository.save(section);
    }

    public List<ClassSection> getSectionsByCourseId(Long courseId) {
        return classSectionRepository.findByCourseId(courseId);
    }

    public ClassSection getSectionById(Long id) {
        return classSectionRepository.findById(id).orElse(null);
    }

    public ClassSection updateSection(Long id, ClassSection sectionDetails) {
        ClassSection section = getSectionById(id);
        if (section != null) {
            section.setTitle(sectionDetails.getTitle());

            // Clean video URL on update
            if (sectionDetails.getVideoUrl() != null) {
                String videoUrl = sectionDetails.getVideoUrl().toLowerCase();
                if (videoUrl.startsWith("blob:") || videoUrl.startsWith("c:\\") ||
                    videoUrl.startsWith("http://localhost:3000") ||
                    videoUrl.contains("file://")) {
                    section.setVideoUrl(null);
                } else {
                    section.setVideoUrl(sectionDetails.getVideoUrl());
                }
            }

            return classSectionRepository.save(section);
        }
        return null;
    }

    public void deleteSection(Long id) {
        classSectionRepository.deleteById(id);
    }

    public List<ClassSection> getAllSections() {
        return classSectionRepository.findAll();
    }
}
