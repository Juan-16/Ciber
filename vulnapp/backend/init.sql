CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(50) NOT NULL,
  password VARCHAR(100) NOT NULL,
  is_admin BOOLEAN DEFAULT FALSE
);

INSERT INTO users (username, password, is_admin) VALUES
('admin', 'SuperAdmin123!', TRUE),
('juan', 'juan123', FALSE);
