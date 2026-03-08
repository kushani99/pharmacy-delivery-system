const cors = require('cors');
const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');

// 1. Load environment variables
dotenv.config();

const app = express();

// 2. Middlewares
// Enable CORS to allow the frontend to communicate with the backend
app.use(cors());
// Parse incoming JSON data
app.use(express.json());

// 3. Database connection setup
const uri = "mongodb://127.0.0.1:27017/pharmacyDB";
mongoose.connect(uri)
    .then(() => console.log("✅ MongoDB database connection established successfully!"))
    .catch(err => console.log("❌ Database connection error: ", err));

// 4. Import Models
const Medicine = require('./models/Medicine'); 
const Order = require('./models/Order');

// 5. API Routes

// Default Route to check if server is alive
app.get('/', (req, res) => {
    res.send("Pharmacy System Backend is Running!");
});

// GET Route: Fetch all medicines from the database
// This was missing in your previous code, causing the "404 Not Found" error
app.get('/api/medicines', async (req, res) => {
    try {
        const medicines = await Medicine.find();
        res.status(200).json(medicines);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// POST Route: Add a new medicine to the stock
app.post('/api/medicines', async (req, res) => {
    try {
        const newMedicine = new Medicine(req.body);
        const savedMedicine = await newMedicine.save();
        res.status(201).json(savedMedicine);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// POST Route: Place a new customer order
app.post('/api/orders', async (req, res) => {
    try {
        const newOrder = new Order(req.body);
        const savedOrder = await newOrder.save();
        res.status(201).json(savedOrder);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// GET Route: View all placed orders
app.get('/api/orders', async (req, res) => {
    try {
        const orders = await Order.find();
        res.status(200).json(orders);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// API to Delete an Order
app.delete('/api/orders/:id', async (req, res) => {
    try {
        await Order.findByIdAndDelete(req.params.id);
        res.status(200).json({ message: "Order Deleted Successfully!" });
    } catch (err) {
        res.status(500).json(err);
    }
});


// API to Delete a Medicine from Stock
app.delete('/api/medicines/:id', async (req, res) => {
    try {
        await Medicine.findByIdAndDelete(req.params.id);
        res.status(200).json({ message: "Medicine removed from stock!" });
    } catch (err) {
        res.status(500).json(err);
    }
});

// 6. Start the Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`🚀 Server is running on port: ${PORT}`);
});