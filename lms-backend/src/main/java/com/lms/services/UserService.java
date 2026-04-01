package com.lms.services;

import java.util.List;

import com.lms.entities.User;

public interface UserService {
	 User register(User user);
	 List<User> getAllUsers();
	 String login(String email,String password);

}
