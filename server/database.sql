CREATE DATABASE IF NOT EXISTS badminton_booking;
USE badminton_booking;

CREATE TABLE courts (
    court_id INT PRIMARY KEY AUTO_INCREMENT,
    court_number INT NOT NULL,
    status ENUM('available', 'booked') DEFAULT 'available'
);

CREATE TABLE bookings (
    booking_id INT PRIMARY KEY AUTO_INCREMENT,
    customer_name VARCHAR(100) NOT NULL,
    phone_number VARCHAR(15) NOT NULL,
    email VARCHAR(100),
    court_id INT NOT NULL,
    start_time DATETIME NOT NULL,
    end_time DATETIME NOT NULL,
    payment_mode ENUM('cash', 'online') NOT NULL,
    amount DECIMAL(10, 2) NOT NULL,
    booking_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (court_id) REFERENCES courts(court_id)
);

-- Insert initial courts (2x3 grid = 6 courts)
INSERT INTO courts (court_number) VALUES 
(1), (2), (3), (4), (5), (6);
