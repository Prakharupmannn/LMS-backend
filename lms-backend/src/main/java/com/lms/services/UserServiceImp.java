package com.lms.services;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.lms.config.JwtUtil;
import com.lms.entities.User;
import com.lms.repos.UserRepo;

@Service
public class UserServiceImp implements UserService {
	@Autowired
	private UserRepo userRepo;
	
	@Override
    public User register(User user) {
        return userRepo.save(user);
    }

    @Override
    public List<User> getAllUsers() {
        return userRepo.findAll();
	

}
    
    @Override
    public String login(String email, String password) {

        User user = userRepo.findByEmail(email);

        if(user != null && user.getPassword().equals(password)) {
            return JwtUtil.generateToken(user.getEmail(),user.getRole());
        }

        return "Invalid Credentials";
    }
}
