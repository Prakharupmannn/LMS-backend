package com.lms.services;

import java.util.List;
import com.lms.entities.Category;

public interface CategoryService {
    Category addCategory(Category category);
    List<Category> getAllCategories();
}