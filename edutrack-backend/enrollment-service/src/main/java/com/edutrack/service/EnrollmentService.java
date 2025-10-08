package com.edutrack.service;

import com.edutrack.model.Course;
import com.edutrack.model.Enrollment;
import com.edutrack.repository.EnrollmentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.util.List;

@Service
public class EnrollmentService {
    @Autowired
    private EnrollmentRepository enrollmentRepository;

    @Autowired
    private RestTemplate restTemplate;

    public Enrollment saveEnrollment(Long userId, Long courseId) {
        Course course = restTemplate.getForObject("http://localhost:8083/api/courses/" + courseId, Course.class);
        Enrollment enrollment = new Enrollment(userId, course);
        return enrollmentRepository.save(enrollment);
    }

    public List<Enrollment> listByUserId(Long userId) {
        return enrollmentRepository.findByUserId(userId);
    }

    public List<Enrollment> listByCourseId(Long courseId) {
        return enrollmentRepository.findByCourse_Id(courseId);
    }

    public Enrollment findByUserIdAndCourseId(Long userId, Long courseId) {
        return enrollmentRepository.findByUserIdAndCourse_Id(userId, courseId);
    }

    public Enrollment updateProgress(Long id, int progress) {
        Enrollment enrollment = enrollmentRepository.findById(id).orElse(null);
        if (enrollment != null) {
            enrollment.setProgress(progress);
            return enrollmentRepository.save(enrollment);
        }
        return null;
    }

    public void deleteEnrollment(Long id) {
        enrollmentRepository.deleteById(id);
    }

    public int getEnrollmentCountByCourse(Long courseId) {
        return enrollmentRepository.countByCourse_Id(courseId);
    }
}
