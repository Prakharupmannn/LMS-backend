-- Insert Users (Mentors)
INSERT INTO user (id, email, name, password, role) VALUES (1, 'john.mentor@example.com', 'John Doe', 'password123', 'MENTOR');
INSERT INTO user (id, email, name, password, role) VALUES (2, 'jane.mentor@example.com', 'Jane Smith', 'password123', 'MENTOR');
INSERT INTO user (id, email, name, password, role) VALUES (3, 'student@example.com', 'Alice Student', 'password', 'STUDENT');

-- Insert Categories
INSERT INTO category (id, description, name) VALUES (1, 'Web Development Courses', 'Web Development');
INSERT INTO category (id, description, name) VALUES (2, 'Data Science and Machine Learning', 'Data Science');
INSERT INTO category (id, description, name) VALUES (3, 'Graphic Design and Art', 'Design');

-- Insert Courses
INSERT INTO course (id, description, image, price, title, category_id, mentor_id) VALUES 
(1, 'Learn full-stack web development from scratch with React and Node.js.', 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=1000&auto=format&fit=crop', 49.99, 'Complete Web Development Bootcamp', 1, 1);

INSERT INTO course (id, description, image, price, title, category_id, mentor_id) VALUES 
(2, 'Master Python for Data Science, Machine Learning, and AI.', 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1000&auto=format&fit=crop', 59.99, 'Python for Data Science', 2, 2);

INSERT INTO course (id, description, image, price, title, category_id, mentor_id) VALUES 
(3, 'Advanced UI/UX design principles using Figma.', 'https://images.unsplash.com/photo-1561070791-2526d30994b5?q=80&w=1000&auto=format&fit=crop', 39.99, 'Advanced UI/UX Design', 3, 1);

INSERT INTO course (id, description, image, price, title, category_id, mentor_id) VALUES 
(4, 'Build beautiful and interactive web applications with modern frontend frameworks.', 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=1000&auto=format&fit=crop', 45.00, 'Frontend Mastery', 1, 2);
