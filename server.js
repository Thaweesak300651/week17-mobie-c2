// const express = require('express');
import express from 'express';
// require('dotenv').config()
import config from './config/index.js';
import morgan from 'morgan';

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const PORT = config.PORT;

app.use(morgan('dev'));

//Method:GET=> Routing: Client request to server:://http://localhost:3000/
app.get('/', (req, res) => {
    // return res.send('API is working with Express');
    return res.status(201).json({ message: 'API is working with Express' });
})

//Method:GET=> Routing: Client request to server:://http://localhost:3000/
app.post('/api/v1/login', (req, res) => {
    app.use(express.json());
    console.log('Received data:', req.body);
    console.log('Name:', req.body.Name);
    console.log('Laser ID:', req.body.laser_id);

    return res.status(201).json({
        message: 'Data received successfully',
        data: req.body
    });
});

app.listen(PORT, () => {
    return console.log(`Server is running on port ${PORT}`);
})