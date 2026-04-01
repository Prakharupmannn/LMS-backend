package com.lms.config;

import org.springframework.context.annotation.*;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;

@Configuration
public class SecurityConfig {

    @Bean
    public JwtFilter jwtFilter() {
        return new JwtFilter();
    }

    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {

        http
            .csrf(csrf -> csrf.disable())
            .authorizeHttpRequests(auth -> auth

                // ✅ Public APIs
                .requestMatchers("/api/users/login", "/api/users/register").permitAll()

                // 🔐 Role-based APIs
                .requestMatchers("/api/categories/**").hasRole("ADMIN")
                .requestMatchers("/api/courses/add").hasRole("MENTOR")
                .requestMatchers("/api/enrollments/**").hasRole("STUDENT")

                // 🔒 All others require login
                .anyRequest().authenticated()
            )

            // 🔥 Add JWT filter
            .addFilterBefore(jwtFilter(), UsernamePasswordAuthenticationFilter.class);

        return http.build();
    }
}