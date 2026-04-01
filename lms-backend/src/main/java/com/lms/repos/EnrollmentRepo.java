package com.lms.repos;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.lms.entities.Enrollment;

public interface EnrollmentRepo extends JpaRepository<Enrollment, Long> {

	List<Enrollment> findByUserId(Long userId);
}
