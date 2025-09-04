document.addEventListener("DOMContentLoaded", function () {
    // Fetch data for Table 1: Train Information
    var xhr1 = new XMLHttpRequest();
    xhr1.open("GET", "http://localhost:5500/trains", true);
    xhr1.onreadystatechange = function () {
        if (xhr1.readyState === XMLHttpRequest.DONE) {
            if (xhr1.status === 200) {
                // Parse the response and populate the first table
                var response1 = JSON.parse(xhr1.responseText);
                var table1Body = document.querySelector("#table1 tbody");
                table1Body.innerHTML = ""; // Clear any existing data

                response1.forEach(function (item) {
                    var row = document.createElement("tr");
                    row.innerHTML = `
                        <td>${item.train_id}</td>
                        <td>${item.train_name}</td>
                        <td>${item.class_type}</td>
                        <td>${item.capacity}</td>
                        <td>${item.price}</td>
                    `;
                    table1Body.appendChild(row);
                });
            } else {
                console.error("Error fetching train information:", xhr1.statusText);
            }
        }
    };
    xhr1.send();

    var xhr2 = new XMLHttpRequest();
    xhr2.open("GET", "http://localhost:5500/schedules", true);
    xhr2.onreadystatechange = function () {
        if (xhr2.readyState === XMLHttpRequest.DONE) {
            if (xhr2.status === 200) {
                // Parse the response and populate the second table
                var response2 = JSON.parse(xhr2.responseText);
                var table2Body = document.querySelector("#table2 tbody");
                table2Body.innerHTML = ""; // Clear any existing data

                response2.forEach(function (item) {
                    var row = document.createElement("tr");
                    row.innerHTML = `
                        <td>${item.schedule_id}</td>
                        <td>${item.train_name}</td>
                        <td>${item.source}</td>
                        <td>${item.destination}</td>
                        <td>${item.departure_time}</td>
                        <td>${item.arrival_time}</td>
                    `;
                    table2Body.appendChild(row);
                });
            } else {
                console.error("Error fetching schedule information:", xhr2.statusText);
            }
        }
    };
    xhr2.send();
});




// Function to generate a random Booking ID
function generateBookingId() {
    return + Math.floor(Math.random() * 1000000);
}

// Function to calculate the total price based on the selected train and number of seats
function calculateTotalPrice() {
    const trainId = document.getElementById("trainId").value;
    const seatsBooked = document.getElementById("seatsBooked").value;
    let pricePerSeat = 0;

    // Train price based on selection
    switch (trainId) {
        case "1": // Express 101
            pricePerSeat = 50.00;
            break;
        case "2": // Superfast 202
            pricePerSeat = 30.00;
            break;
        case "3": // Local 303
            pricePerSeat = 15.00;
            break;
        case "4": // Shatabadi Express
            pricePerSeat = 100.00;
            break;
        case "5": // Rajdhani Express
            pricePerSeat = 70.00;
            break;
        default:
            pricePerSeat = 0;
            break;
    }

    // Calculate total price
    if (seatsBooked > 0) {
        return (pricePerSeat * seatsBooked).toFixed(2);
    } else {
        return 0;
    }
}

// Populate the form on page load
document.addEventListener("DOMContentLoaded", function () {
    // Automatically generate a Booking ID when the page loads
    document.getElementById("bookingId").value = generateBookingId();
    
    // Event listener for when the train or seats are selected
    document.getElementById("trainId").addEventListener("change", function () {
        const totalPrice = calculateTotalPrice();
        document.getElementById("totalPrice").value = totalPrice;
    });

    document.getElementById("seatsBooked").addEventListener("input", function () {
        const totalPrice = calculateTotalPrice();
        document.getElementById("totalPrice").value = totalPrice;
    });
});

// Payment Modal functionality
const modal = document.getElementById("paymentModal");
const proceedPaymentBtn = document.getElementById("proceedPaymentBtn");
const closeModalBtn = document.getElementById("closeModalBtn");
const paymentForm = document.getElementById("paymentForm");

// When the user clicks on "Proceed to Payment" button, show the modal
proceedPaymentBtn.addEventListener("click", function () {
    const bookingId = document.getElementById("bookingId").value;
    const totalPrice = document.getElementById("totalPrice").value;

    // Generate payment ID (can be dynamic or based on system)
    const paymentId = + Math.floor(Math.random() * 1000000);

    // Populate modal fields
    document.getElementById("paymentId").value = paymentId;
    document.getElementById("modalBookingId").value = bookingId;
    document.getElementById("amount").value = totalPrice;
    document.getElementById("transactionDate").value = new Date().toLocaleDateString();

    // Show modal
    modal.style.display = "block";
});

// When the user clicks on the close button (X), close the modal
closeModalBtn.addEventListener("click", function () {
    modal.style.display = "none";
});

// When the user clicks anywhere outside of the modal, close it
window.addEventListener("click", function (event) {
    if (event.target === modal) {
        modal.style.display = "none";
    }
});

// Handle form submission
paymentForm.addEventListener("submit", function (event) {
    event.preventDefault(); // Prevent form submission to handle payment here
    
    // Get selected payment method
    const paymentMethod = document.getElementById("paymentMethod").value;

    // Get form values
    const paymentId = document.getElementById("paymentId").value;
    const bookingId = document.getElementById("modalBookingId").value;
    const amount = document.getElementById("amount").value;
    const transactionDate = document.getElementById("transactionDate").value;

    // You can process the payment here (e.g., call an API)

    // Display a confirmation alert or redirect
    alert(`Payment Confirmed!\n\nPayment ID: ${paymentId}\nBooking ID: ${bookingId}\nAmount: ${amount}\nPayment Method: ${paymentMethod}\nTransaction Date: ${transactionDate}`);

    // Close the modal after confirmation
    modal.style.display = "none";
});

$(document).ready(function () {
    // Function to format the current date in yyyy-mm-dd
    function getCurrentDate() {
        const now = new Date();
        const year = now.getFullYear();
        const month = String(now.getMonth() + 1).padStart(2, '0'); // Month is zero-based
        const day = String(now.getDate()).padStart(2, '0');
        return `${year}-${month}-${day}`;
    }

    // When the payment modal is opened, set the transaction date
    $('#paymentModal').on('show', function () {
        $('#transactionDate').val(getCurrentDate());
    });

    // Or if using a button to open the modal
    $('#proceedPaymentBtn').click(function () {
        $('#transactionDate').val(getCurrentDate());
        $('#paymentModal').show(); // Show the modal
    });

    // Close the modal
    $('#closeModalBtn').click(function () {
        $('#paymentModal').hide();
    });

    // Other code related to form submission can go here
});



$(document).ready(function () {
    // Event listener for the Confirm Payment button
    $('#paymentForm').submit(function (event) {
        event.preventDefault(); // Prevent the default form submission

        // Get data from the booking form
        const bookingId = parseInt($('#bookingId').val());
        const userId = parseInt($('#userId').val());
        const trainId = parseInt($('#trainId').val());
        const dateOfTravel = $('#dateOfTravel').val();
        const seatsBooked = parseInt($('#seatsBooked').val());
        const totalPrice = parseFloat($('#totalPrice').val());

        // Validate the date of travel
        if (!dateOfTravel) {
            alert('Please select a valid date of travel');
            return;
        }

        // Prepare the booking data
        const bookingData = {
            booking_id: bookingId,
            user_id: userId,
            train_id: trainId,
            date_of_travel: dateOfTravel,
            seats_booked: seatsBooked,
            total_price: totalPrice,
        };

        // AJAX POST request to insert into the Bookings table
        $.ajax({
            type: 'POST',
            url: 'http://localhost:5500/bookings',
            data: JSON.stringify(bookingData),
            contentType: 'application/json',
            success: function (response) {
                console.log('Booking added successfully:', response);

                // After successful booking insertion, insert into the Payments table
                const paymentId = parseInt($('#paymentId').val());
                const paymentMethod = $('#paymentMethod').val();
                const amount = totalPrice; // Use the total price as the payment amount

                // Handle transaction date formatting
                const transactionDate = $('#transactionDate').val()
                    ? new Date($('#transactionDate').val()).toISOString().split('T')[0]
                    : '';

                // Prepare the payment data
                const paymentData = {
                    payment_id: paymentId,
                    booking_id: bookingId,
                    amount: amount,
                    payment_method: paymentMethod,
                    transaction_date: transactionDate, // Use the formatted date
                };

                // AJAX POST request to insert into the Payments table
                $.ajax({
                    type: 'POST',
                    url: 'http://localhost:5500/payments',
                    data: JSON.stringify(paymentData),
                    contentType: 'application/json',
                    success: function (response) {
                        alert('Payment added successfully');
                        // Clear the payment form fields after successful submission
                        $('#paymentForm')[0].reset();
                        $('#paymentModal').hide(); // Close the modal
                    },
                    error: function (xhr, status, error) {
                        console.error('Error adding payment:', error);
                        alert('Error adding payment. Please try again.');
                    },
                });
            },
            error: function (xhr, status, error) {
                console.error('Error adding booking:', error);
                alert('Error adding booking. Please try again.');
            },
        });
    });
});





