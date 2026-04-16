require('dotenv').config(); 
const express = require('express');
const mongoose = require('mongoose');
const productRoutes = require('./routes/productRoutes');

const app = express();


app.use(express.json());


app.use('/api/products', productRoutes);


app.get('/', (req, res) => {
    res.send('API is running...');
});


const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI;

mongoose.connect(MONGO_URI)
    .then(() => {
        console.log('MongoDB Connected successfully!');
        
        
        app.listen(PORT, () => {
            console.log(` Server is running on: http://localhost:${PORT}`);
            console.log(` Testing endpoint: http://localhost:${PORT}/api/products`);
        });
    })
    .catch((err) => {
        console.error(' Database connection failed:');
        console.error(err.message);
        
        process.exit(1);
    });