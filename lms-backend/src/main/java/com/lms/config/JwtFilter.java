package com.lms.config;

import jakarta.servlet.*;
import jakarta.servlet.http.*;

import java.io.IOException;
import java.util.List;

import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.authority.SimpleGrantedAuthority;

public class JwtFilter implements Filter {

    @Override
    public void doFilter(ServletRequest request, ServletResponse response, FilterChain chain)
            throws IOException, ServletException {

        HttpServletRequest req = (HttpServletRequest) request;
        String path = req.getRequestURI();

        // ✅ Allow login & register
        if (path.contains("/login") || path.contains("/register")) {
            chain.doFilter(request, response);
            return;
        }

        String authHeader = req.getHeader("Authorization");

        if (authHeader != null && authHeader.startsWith("Bearer ")) {

            String token = authHeader.substring(7);

            try {
                // 🔥 Extract data
                String email = JwtUtil.extractEmail(token);
                String role = JwtUtil.extractRole(token);

                // 🔥 Validate token
                JwtUtil.validateToken(token);

                // 🔥 Set authentication (VERY IMPORTANT)
                UsernamePasswordAuthenticationToken auth =
                        new UsernamePasswordAuthenticationToken(
                                email,
                                null,
                                List.of(new SimpleGrantedAuthority("ROLE_" + role))
                        );

                SecurityContextHolder.getContext().setAuthentication(auth);

                chain.doFilter(request, response);

            } catch (Exception e) {
                ((HttpServletResponse) response).sendError(401, "Invalid Token");
            }

        } else {
            ((HttpServletResponse) response).sendError(401, "Missing Token");
        }
    }
}