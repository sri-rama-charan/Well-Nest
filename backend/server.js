const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const connectDB = require('./config/db');

// Load env vars
dotenv.config();

// Connect to database
connectDB();

const app = express();

// Body parser and CORS
app.use(express.json());
app.use(cors());

// Mount Routers
app.use('/api/auth', require('./routes/authRoutes'));
// app.use('/api/counselors', require('./routes/counselorRoutes'));
app.use('/api/appointments', require('./routes/appointmentRoutes'));
// app.use('/api/resources', require('./routes/resourceRoutes'));
// app.use('/api/forum', require('./routes/forumRoutes'));


const PORT = process.env.PORT || 5001;

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));