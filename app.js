const express = require('express');
const app = express();

const PORT = 3000;

app.use(express.json());

// Home Route
app.get('/', (req, res) => {
    res.send('Online Food Delivery System Running');
});

// Restaurants Route
app.get('/restaurants', (req, res) => {
    res.json([
        {
            id: 1,
            name: 'Pizza Point',
            location: 'Rawalpindi'
        },
        {
            id: 2,
            name: 'Burger House',
            location: 'Islamabad'
        }
    ]);
});

// Orders Route
app.get('/orders', (req, res) => {
    res.json([
        {
            orderId: 101,
            customer: 'Ali',
            item: 'Pizza',
            status: 'Preparing'
        }
    ]);
});

// Payment Route
app.get('/payment', (req, res) => {
    res.json({
        paymentId: 5001,
        amount: 1500,
        method: 'Card',
        status: 'Success'
    });
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});