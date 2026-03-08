const mongoose = require('mongoose');

// Define what information a Medicine should have
const MedicineSchema = new mongoose.Schema({
    name: { type: String, required: true },       
    brand: { type: String, required: true },     
    price: { type: Number, required: true },      
    stock: { type: Number, required: true },      
    category: { type: String },                   
    expiryDate: { type: Date }                    
});

module.exports = mongoose.model('Medicine', MedicineSchema);