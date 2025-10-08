package com.edutrack.repository;

import com.edutrack.model.Enrollment;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface EnrollmentRepository extends JpaRepository<Enrollment, Long> {
    List<Enrollment> findByUserId(Long userId);
    List<Enrollment> findByCourse_Id(Long courseId);
    Enrollment findByUserIdAndCourse_Id(Long userId, Long courseId);
    int countByCourse_Id(Long courseId);
}
