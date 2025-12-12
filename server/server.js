const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const connectDB = require('./config/db');

//loading config
dotenv.config();

//connect to database
connectDB();

const app = express();

//middleware
app.use(cors());// Allows the frontend to talk to the backend
app.use(express.json());// Allow us to read JSON data sent in the body
app.use(express.urlencoded({ extended: false }));

//Routes
app.use('/api/jobs', require('./routes/jobRoutes'));

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
})