package com.lms.repos;

import org.springframework.data.jpa.repository.JpaRepository;

import com.lms.entities.Course;

public interface CourseRepo extends JpaRepository<Course, Long> {

}
