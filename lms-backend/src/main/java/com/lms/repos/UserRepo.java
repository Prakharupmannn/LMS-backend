

package com.lms.repos;

import org.springframework.data.jpa.repository.JpaRepository;

import com.lms.entities.User;

public interface UserRepo extends JpaRepository<User, Long> {
	 User findByEmail(String email);
	 


}
