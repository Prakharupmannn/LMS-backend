package com.lms.services;

import java.util.List;

import com.lms.entities.Enrollment;

public interface EnrollmentService {

	Enrollment enroll(Enrollment enrollment);
	List<Enrollment> getUserEnrollments(Long userId);
}
