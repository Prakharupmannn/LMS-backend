package com.lms.repos;

import org.springframework.data.jpa.repository.JpaRepository;
import com.lms.entities.Category;

public interface CategoryRepo extends JpaRepository<Category, Long> {
}