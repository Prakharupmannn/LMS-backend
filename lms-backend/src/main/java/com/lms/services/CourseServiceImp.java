package com.lms.services;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.lms.entities.Course;
import com.lms.repos.CourseRepo;

@Service
public class CourseServiceImp implements CourseService {
	
	@Autowired
	private CourseRepo courseRepo;
	
	@Override
	public Course addCourse(Course course) {
		return courseRepo.save(course);
	}
	
	@Override
    public List<Course> getAllCourses() {
        return courseRepo.findAll();
    }
	
	@Override
	public Course getCourseById(Long id) {
		return courseRepo.findById(id).orElse(null);
	}
	

}
