-- Users Table
CREATE TABLE Users (
    user_id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(150) UNIQUE NOT NULL,
    password VARCHAR(100) NOT NULL,
    phone_number VARCHAR(15),
	is_admin BOOLEAN DEFAULT FALSE
);


CREATE TABLE Trains (
    train_id SERIAL PRIMARY KEY,
    train_name VARCHAR(100) UNIQUE NOT NULL,
    class_type VARCHAR(50) NOT NULL,         -- E.g., Sleeper, AC, General
    capacity INT NOT NULL,                  -- Total number of seats
    price DECIMAL(10, 2) NOT NULL           -- Base price per ticket
);

CREATE TABLE Stations (
    station_id SERIAL PRIMARY KEY,
    station_name VARCHAR(100) UNIQUE NOT NULL,
    city VARCHAR(100),
    state VARCHAR(100)
);

CREATE TABLE Schedules (
    schedule_id SERIAL PRIMARY KEY,
    train_name VARCHAR(100) REFERENCES Trains(train_name) ON DELETE CASCADE,
    source VARCHAR(100) REFERENCES Stations(station_name) ON DELETE CASCADE,
    destination VARCHAR(100) REFERENCES Stations(station_name) ON DELETE CASCADE,
    departure_time TIMESTAMP NOT NULL,
    arrival_time TIMESTAMP NOT NULL
);

-- Bookings Table
CREATE TABLE Bookings (
    booking_id SERIAL PRIMARY KEY,
    user_id INT REFERENCES Users(user_id) ON DELETE CASCADE,
    train_id INT REFERENCES Trains(train_id) ON DELETE CASCADE,
    date_of_travel DATE NOT NULL,
    seats_booked INT NOT NULL,
    total_price DECIMAL(10, 2) NOT NULL
);


-- Payment Table
CREATE TABLE Payment (
    payment_id SERIAL PRIMARY KEY,
    booking_id INT REFERENCES Bookings(booking_id) ON DELETE CASCADE,
    amount DECIMAL(10, 2) NOT NULL,
    payment_method VARCHAR(50) NOT NULL,
    transaction_date DATE
);


INSERT INTO Users (name, email, password, phone_number, is_admin)
VALUES 
    ('John Doe', 'john.doe@example.com', 'hashedpassword123', '1234567890', FALSE),
    ('Jane Smith', 'jane.smith@example.com', 'hashedpassword456', '0987654321', FALSE),
    ('Alice Brown', 'alice.brown@example.com', 'hashedpassword789', '1122334455', FALSE),
    ('Bob White', 'bob.white@example.com', 'hashedpassword000', NULL, FALSE);

INSERT INTO Users (name, email, password, phone_number, is_admin)
VALUES (
    'Admin',                    -- Admin's name
    'admin@ontrack.com',             -- Admin's email
    '$2b$10$d/osZgz01wenPnZhirzEg.EH2nxdEv.H1zySTWbtb51PpszkdMAcO', -- admin_password
    '9876543210',                    -- Admin's phone number
    TRUE                             -- Set is_admin to TRUE
);

INSERT INTO Trains (train_name, class_type, capacity, price)
VALUES
    ('Express 101', 'AC', 200, 50.00),
    ('Superfast 202', 'Sleeper', 300, 30.00),
    ('Local 303', 'General', 500, 15.00),
    ('Shatabdi Express', 'AC', 150, 100.00),
    ('Rajdhani Express', 'Sleeper', 250, 70.00);

INSERT INTO Stations (station_name, city, state)
VALUES 
    ('New York Station', 'New York', 'NY'),
    ('Washington Union Station', 'Washington', 'DC'),
    ('Philadelphia Station', 'Philadelphia', 'PA'),
    ('Baltimore Station', 'Baltimore', 'MD'),
    ('Chicago Station', 'Chicago', 'IL');

INSERT INTO Schedules (train_name, source, destination, departure_time, arrival_time)
VALUES
    ('Express 101', 'New York Station', 'Washington Union Station', '2024-12-01 08:00:00', '2024-12-01 12:00:00'),
    ('Superfast 202', 'Chicago Station', 'Washington Union Station', '2024-12-02 07:00:00', '2024-12-02 17:00:00'),
    ('Local 303', 'Philadelphia Station', 'Baltimore Station', '2024-12-03 10:00:00', '2024-12-03 13:00:00'),
    ('Shatabdi Express', 'New York Station', 'Baltimore Station', '2024-12-04 09:00:00', '2024-12-04 13:30:00'),
    ('Rajdhani Express', 'Philadelphia Station', 'Chicago Station', '2024-12-05 15:00:00', '2024-12-06 05:00:00');

INSERT INTO Bookings (user_id, train_id, date_of_travel, seats_booked, total_price)
VALUES
    (2, 1, '2024-12-01', 2, 100.00),
    (3, 2, '2024-12-02', 1, 30.00),
    (4, 3, '2024-12-03', 4, 60.00),
    (5, 4, '2024-12-04', 3, 300.00),
    (2, 5, '2024-12-05', 2, 140.00);

INSERT INTO Payment (booking_id, amount, payment_method, transaction_date)
VALUES
    (1, 100.00, 'Credit Card', '2024-11-25'),
    (2, 30.00, 'Debit Card', '2024-11-26'),
    (3, 60.00, 'UPI', '2024-11-27'),
    (4, 300.00, 'Net Banking', '2024-11-28'),
    (5, 140.00, 'Wallet', '2024-11-29');


-- Fetch all data from Users table
SELECT * FROM Users;

-- Fetch all data from Trains table
SELECT * FROM Trains;

-- Fetch all data from Stations table
SELECT * FROM Stations;

-- Fetch all data from Schedules table
SELECT * FROM Schedules;

-- Fetch all data from Bookings table
SELECT * FROM Bookings;

-- Fetch all data from Payment table
SELECT * FROM Payment;

