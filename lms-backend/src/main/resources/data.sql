INSERT INTO category (id, name, description) VALUES (1, 'Development', 'Coding and programming');
INSERT INTO category (id, name, description) VALUES (2, 'Design', 'UI/UX and Graphic Design');

INSERT INTO "USER" (id, name, email, password, role) VALUES (1, 'Test User', 'test@test.com', 'password', 'STUDENT');
INSERT INTO "USER" (id, name, email, password, role) VALUES (2, 'Instructor Mark', 'mark@test.com', 'password', 'INSTRUCTOR');

INSERT INTO course (id, title, description, price, image, category_id, mentor_id) VALUES 
(101, 'Introduction to GraphQL and Apollo', 'Learn GraphQL integration.', 29.99, 'https://images.unsplash.com/photo-1555099962-4199c345e5dd?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', 1, 2);

INSERT INTO course (id, title, description, price, image, category_id, mentor_id) VALUES 
(102, 'Product Management 101', 'Learn how to manage products.', 0.0, 'https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', 2, 2);

INSERT INTO course (id, title, description, price, image, category_id, mentor_id) VALUES 
(103, 'Advanced UI/UX Design with Figma', 'Master the art of creating beautiful interfaces.', 59.99, 'https://images.unsplash.com/photo-1561070791-2526d30994b5?ixlib=rb-4.0.3&auto=format&fit=crop&w=1400&q=80', 2, 2);
