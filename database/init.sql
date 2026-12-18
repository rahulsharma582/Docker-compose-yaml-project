CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100),
    email VARCHAR(150)
);

INSERT INTO users (name, email) VALUES
('Rahul', 'rahul@gmail.com'),
('Amit', 'amit@gmail.com'),
('Priya', 'priya@gmail.com');