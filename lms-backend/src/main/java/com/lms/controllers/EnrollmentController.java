package com.lms.controllers;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.lms.entities.Enrollment;
import com.lms.services.EnrollmentService;

@RestController
@RequestMapping("/api/enrollments")
@CrossOrigin("*")//allow requests from all origins(any frontend)
public class EnrollmentController {
	
	@Autowired
	private EnrollmentService enrollmentService;
	
	@PostMapping("/enroll")
	public Enrollment enroll(@RequestBody Enrollment enrollment) {
		return enrollmentService.enroll(enrollment);
	}
	
	  @GetMapping("/user/{userId}")
	    public List<Enrollment> getUserEnrollments(@PathVariable Long userId) {
	        return enrollmentService.getUserEnrollments(userId);
	    }
	
	
	
	
}
