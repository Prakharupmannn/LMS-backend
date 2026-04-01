package com.lms.controllers;

import com.lms.entities.User;
import com.lms.services.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/users")
@CrossOrigin("*")
public class UserController {

    @Autowired
    private UserService userService;

    @PostMapping("/register")
    public User register(@RequestBody User user) {
        return userService.register(user);
    }

    @GetMapping("/")
    public List<User> getUsers() {
        return userService.getAllUsers();
    }
    
    @PostMapping("/login")
    public String login(@RequestBody User user) {
    	return userService.login(user.getEmail(),user.getPassword());
    }
}