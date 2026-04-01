package com.lms.services;

import java.time.LocalDateTime;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.lms.entities.Enrollment;
import com.lms.repos.EnrollmentRepo;

@Service
public class EnrollmentServiceImp implements EnrollmentService {
	
	@Autowired
	private EnrollmentRepo enrollmentRepo;
	
	@Override
	public Enrollment enroll(Enrollment enrollment) {
		enrollment.setEnrolledAt(LocalDateTime.now());
		return enrollmentRepo.save(enrollment);
	}
	
	@Override
	public List<Enrollment> getUserEnrollments(Long userId){
		return enrollmentRepo.findByUserId(userId);
	}
	
	

}
