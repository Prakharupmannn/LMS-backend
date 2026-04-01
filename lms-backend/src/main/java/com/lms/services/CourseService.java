package com.lms.services;

import java.util.List;

import com.lms.entities.Course;

public interface CourseService {
	Course addCourse(Course course);
	List<Course> getAllCourses();
	Course getCourseById(Long id);

}
