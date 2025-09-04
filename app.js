const {Client} = require('pg');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const bodyParser = require('body-parser');
require('dotenv').config();


const client = new Client({
    user: process.env.DB_USER,
    host: process.env.DB_HOST,
    database: process.env.DB_NAME,
    password: process.env.DB_PASSWORD,
    port: process.env.DB_PORT,
    jwtSecret: process.env.JWT_SECRET,
})

client.connect();

const express = require('express')
const server = express();
server.use(express.json());
server.use(express.urlencoded({ extended: true }));
const cors = require('cors');
server.use(cors());

server.use(bodyParser.json());


const morgan = require('morgan')
server.use(morgan('tiny'));


const JWT_SECRET = process.env.JWT_SECRET || 'hellogirl';

// Routes

// Signup Route
server.post('/signup', async (req, res) => {
    console.log('Received signup request:', req.body); // Log incoming request data

    const { name, email, password, phone } = req.body;

    if (!name || !email || !password || !phone) {
        return res.status(400).json({ message: 'All fields are required.' });
    }

    try {
        // Check if email already exists
        const checkEmailQuery = 'SELECT * FROM Users WHERE email = $1';
        const { rows } = await client.query(checkEmailQuery, [email]);

        if (rows.length > 0) {
            return res.status(409).json({ message: 'Email already exists.' });
        }

        // Hash the password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Insert user into the Users table
        const insertUserQuery = 'INSERT INTO Users (name, email, password, phone_number) VALUES ($1, $2, $3, $4) RETURNING *';
        const result = await client.query(insertUserQuery, [name, email, hashedPassword, phone]);

        console.log('User created:', result.rows[0]); // Log created user

        res.status(201).json({
            message: 'User registered successfully.',
            user: result.rows[0],
        });
    } catch (error) {
        console.error('Error signing up:', error);
        res.status(500).json({ message: 'Error occurred while signing up.' });
    }
});


server.post('/login', async (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({ message: 'Email and password are required.' });
    }

    try {
        // Find the user by email
        const { rows } = await client.query('SELECT * FROM Users WHERE email = $1', [email]);

        if (rows.length === 0) {
            return res.status(401).json({ message: 'Invalid email or password.' });
        }

        const user = rows[0];

        // Compare the password
        const isPasswordValid = await bcrypt.compare(password, user.password);
        if (!isPasswordValid) {
            return res.status(401).json({ message: 'Invalid email or password.' });
        }

        // Set default expiration time if it's not set
        const expirationTime = process.env.JWT_EXPIRATION || '1h';  // Default to 1 hour if not set

        // Generate JWT token
        const token = jwt.sign(
            { userId: user.user_id, email: user.email, isAdmin: user.is_admin },
            process.env.JWT_SECRET,
            { expiresIn: expirationTime }
        );

        // Return the token along with a redirect URL based on the user's admin status
        const redirectUrl = user.is_admin ? 'admin.html' : 'main.html';
        res.status(200).json({ message: 'Login successful.', token, redirectUrl });

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Error occurred while logging in.' });
    }
});



server.get('/users' , (req,res) => {
    client.query('Select *from Users', (err,result) => {
        if(!err){
            res.send(result.rows);
        } else{
            res.send(err.message);
        }
    })
})

server.get('/trains' , (req,res) => {
    client.query('Select *from Trains', (err,result) => {
        if(!err){
            res.send(result.rows);
        } else{
            res.send(err.message);
        }
    })
})


server.get('/stations' , (req,res) => {
    client.query('Select *from Stations', (err,result) => {
        if(!err){
            res.send(result.rows);
        } else{
            res.send(err.message);
        }
    })
})


server.get('/schedules' , (req,res) => {
    client.query('Select *from Schedules', (err,result) => {
        if(!err){
            res.send(result.rows);
        } else{
            res.send(err.message);
        }
    })
})

server.get('/bookings' , (req,res) => {
    client.query('Select *from Bookings', (err,result) => {
        if(!err){
            res.send(result.rows);
        } else{
            res.send(err.message);
        }
    })
})


server.get('/payments' , (req,res) => {
    client.query('select *from Payments', (err,result) => {
        if(!err){
            res.send(result.rows);
        } else{
            res.send(err.message);
        }
    })
})



server.post('/trains', (req, res) => {
    const { train_id, train_name, class_type, capacity, price } = req.body;
    let insertQuery = `INSERT INTO Trains(train_id, train_name, class_type, capacity, price)
                       VALUES(${train_id}, '${train_name}', '${class_type}', ${capacity}, ${price})`;

    client.query(insertQuery, (err, result) => {
        if (!err) {
            res.send('Train insertion was successful');
        } else {
            console.log(err.message);
        }
    });
});



server.post('/stations', (req, res) => {
    const { station_id, station_name, city, state } = req.body;
    let insertQuery = `INSERT INTO Stations(station_id, station_name, city, state)
                       VALUES(${station_id}, '${station_name}', '${city}', '${state}')`;

    client.query(insertQuery, (err, result) => {
        if (!err) {
            res.send('Station insertion was successful');
        } else {
            console.log(err.message);
        }
    });
});



server.post('/schedules', (req, res) => {
    const { schedule_id, train_name, source, destination, departure_time, arrival_time } = req.body;
    let insertQuery = `INSERT INTO Schedules(schedule_id, train_name, source, destination, departure_time, arrival_time)
                       VALUES(${schedule_id}, '${train_name}', '${source}', '${destination}', '${departure_time}', '${arrival_time}')`;

    client.query(insertQuery, (err, result) => {
        if (!err) {
            res.send('Schedule insertion was successful');
        } else {
            console.log(err.message);
        }
    });
});



server.post('/bookings', (req, res) => {
    const { booking_id, user_id, train_id, date_of_travel, seats_booked, total_price } = req.body;
    let insertQuery = `INSERT INTO Bookings(booking_id, user_id, train_id, date_of_travel, seats_booked, total_price)
                       VALUES(${booking_id}, ${user_id}, ${train_id}, '${date_of_travel}', ${seats_booked}, ${total_price})`;

    client.query(insertQuery, (err, result) => {
        if (!err) {
            res.send('Booking insertion was successful');
        } else {
            console.log(err.message);
        }
    });
});


server.post('/payments', (req, res) => {
    const { payment_id, booking_id, amount, payment_method, transaction_date } = req.body;
    let insertQuery = `INSERT INTO Payment(payment_id, booking_id, amount, payment_method, transaction_date)
                       VALUES(${payment_id}, ${booking_id}, ${amount}, '${payment_method}', '${transaction_date}')`;

    client.query(insertQuery, (err, result) => {
        if (!err) {
            res.send('Payment insertion was successful');
        } else {
            console.log(err.message);
        }
    });
});




server.get('/users/:user_id', (req, res) => {
    const { user_id } = req.params;
    const query = 'SELECT * FROM Users WHERE user_id = $1';
    
    client.query(query, [user_id], (err, result) => {
        if (err) {
            console.error(err.message);
            res.status(500).send('Internal Server Error');
        } else {
            if (result.rows.length > 0) {
                res.json(result.rows[0]);
            } else {
                res.status(404).send('User not found');
            }
        }
    });
});


server.put('/users/:user_id', (req, res) => {
    const { user_id } = req.params;
    const { name, email, password, phone_number, is_admin } = req.body;
    const query = 'UPDATE Users SET name = $1, email = $2, password = $3, phone_number = $4, is_admin = $5 WHERE user_id = $6';
    const values = [name, email, password, phone_number, is_admin, user_id];

    client.query(query, values, (err, result) => {
        if (err) {
            console.error(err.message);
            res.status(500).send('Internal Server Error');
        } else {
            res.send('User data updated successfully');
        }
    });
});


server.get('/trains/:train_id', (req, res) => {
    const { train_id } = req.params;
    const query = 'SELECT * FROM Trains WHERE train_id = $1';
    
    client.query(query, [train_id], (err, result) => {
        if (err) {
            console.error(err.message);
            res.status(500).send('Internal Server Error');
        } else {
            if (result.rows.length > 0) {
                res.json(result.rows[0]);
            } else {
                res.status(404).send('Train not found');
            }
        }
    });
});


server.put('/trains/:train_id', (req, res) => {
    const { train_id } = req.params;
    const { train_name, class_type, capacity, price } = req.body;
    const query = 'UPDATE Trains SET train_name = $1, class_type = $2, capacity = $3, price = $4 WHERE train_id = $5';
    const values = [train_name, class_type, capacity, price, train_id];

    client.query(query, values, (err, result) => {
        if (err) {
            console.error(err.message);
            res.status(500).send('Internal Server Error');
        } else {
            res.send('Train data updated successfully');
        }
    });
});


server.get('/stations/:station_id', (req, res) => {
    const { station_id } = req.params;
    const query = 'SELECT * FROM Stations WHERE station_id = $1';
    
    client.query(query, [station_id], (err, result) => {
        if (err) {
            console.error(err.message);
            res.status(500).send('Internal Server Error');
        } else {
            if (result.rows.length > 0) {
                res.json(result.rows[0]);
            } else {
                res.status(404).send('Station not found');
            }
        }
    });
});


server.put('/stations/:station_id', (req, res) => {
    const { station_id } = req.params;
    const { station_name, city, state } = req.body;
    const query = 'UPDATE Stations SET station_name = $1, city = $2, state = $3 WHERE station_id = $4';
    const values = [station_name, city, state, station_id];

    client.query(query, values, (err, result) => {
        if (err) {
            console.error(err.message);
            res.status(500).send('Internal Server Error');
        } else {
            res.send('Station data updated successfully');
        }
    });
});



server.get('/schedules/:schedule_id', (req, res) => {
    const { schedule_id } = req.params;
    const query = 'SELECT * FROM Schedules WHERE schedule_id = $1';
    
    client.query(query, [schedule_id], (err, result) => {
        if (err) {
            console.error(err.message);
            res.status(500).send('Internal Server Error');
        } else {
            if (result.rows.length > 0) {
                res.json(result.rows[0]);
            } else {
                res.status(404).send('Schedule not found');
            }
        }
    });
});


server.put('/schedules/:id', (req, res) => {
    const scheduleId = req.params.id;
    const { train_name, source, destination, departure_time, arrival_time } = req.body;

    // Log incoming request data
    console.log("Updating schedule with ID:", scheduleId);
    console.log("Data to be updated:", req.body);

    const updateQuery = `
        UPDATE Schedules 
        SET 
            train_name = $1, 
            source = $2, 
            destination = $3, 
            departure_time = $4, 
            arrival_time = $5 
        WHERE 
            schedule_id = $6 
        RETURNING *;
    `;

    client.query(
        updateQuery,
        [train_name, source, destination, departure_time, arrival_time, scheduleId],
        (err, result) => {
            if (err) {
                console.error('Database error:', err); // Log the exact error
                return res.status(500).send({ error: err.message });
            }

            if (result.rowCount === 0) {
                return res.status(404).send({ message: "Schedule not found." });
            }

            res.send({
                message: "Schedule updated successfully!",
                updatedSchedule: result.rows[0],
            });
        }
    );
});



server.get('/bookings/:booking_id', (req, res) => {
    const { booking_id } = req.params;
    const query = 'SELECT * FROM Bookings WHERE booking_id = $1';
    
    client.query(query, [booking_id], (err, result) => {
        if (err) {
            console.error(err.message);
            res.status(500).send('Internal Server Error');
        } else {
            if (result.rows.length > 0) {
                res.json(result.rows[0]);
            } else {
                res.status(404).send('Booking not found');
            }
        }
    });
});


server.put('/bookings/:booking_id', (req, res) => {
    const { booking_id } = req.params;
    const { user_id, train_id, date_of_travel, seats_booked, total_price } = req.body;
    const query = 'UPDATE Bookings SET user_id = $1, train_id = $2, date_of_travel = $3, seats_booked = $4, total_price = $5 WHERE booking_id = $6';
    const values = [user_id, train_id, date_of_travel, seats_booked, total_price, booking_id];

    client.query(query, values, (err, result) => {
        if (err) {
            console.error(err.message);
            res.status(500).send('Internal Server Error');
        } else {
            res.send('Booking data updated successfully');
        }
    });
});


server.get('/payments/:booking_id', (req, res) => {
    const { booking_id } = req.params;
    const query = 'SELECT * FROM Payment WHERE booking_id = $1';

    client.query(query, [booking_id], (err, result) => {
        if (err) {
            console.error('Error executing query:', err.message);
            res.status(500).json({ error: 'Internal Server Error' });
        } else {
            if (result.rows.length > 0) {
                res.json(result.rows[0]);
            } else {
                res.status(404).json({ message: 'Payment not found' });
            }
        }
    });
});


server.put('/payments/:payment_id', (req, res) => {
    const { payment_id } = req.params;
    const { booking_id, amount, payment_method, transaction_date } = req.body;
    const query = 'UPDATE Payment SET booking_id = $1, amount = $2, payment_method = $3, transaction_date = $4 WHERE payment_id = $5';
    const values = [booking_id, amount, payment_method, transaction_date, payment_id];

    client.query(query, values, (err, result) => {
        if (err) {
            console.error(err.message);
            res.status(500).send('Internal Server Error');
        } else {
            res.send('Payment data updated successfully');
        }
    });
});



server.get('/bookingsByDate', async (req, res) => {
    try {
        const { date } = req.query;

        // Log the date for debugging
        console.log("Received date:", date);

        // Query to get bookings for a specific date
        const result = await client.query(
            'SELECT * FROM bookings WHERE date_of_travel = $1',
            [date]
        );

        if (result.rowCount === 0) {
            return res.status(404).send('No bookings found for this date');
        }

        // Send the bookings as JSON
        res.json(result.rows);
    } catch (err) {
        console.error("Error fetching bookings:", err);
        res.status(500).send('Internal Server Error');
    }
});

server.get('/admin/revenue-by-train', async (req, res) => {
    try {
        // Execute the query to get total revenue by train
        const result = await client.query(`
            SELECT 
                t.train_name, 
                SUM(b.total_price) AS total_revenue 
            FROM 
                Bookings b 
            JOIN 
                Trains t 
            ON 
                b.train_id = t.train_id 
            GROUP BY 
                t.train_name;
        `);

        // Send the result as a JSON response
        res.json(result.rows);
    } catch (err) {
        console.error('Error fetching revenue data:', err);
        res.status(500).json({ error: 'Internal Server Error' });
    }
});







server.listen(5500);